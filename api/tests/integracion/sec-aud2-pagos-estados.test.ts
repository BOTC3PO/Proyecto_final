/**
 * Auditoría 11/2026 (corrida 2) — estados de pago.
 *  - Un aviso o una conciliación «fallida» bajaba a fallida un pago ya cobrado; reconfirmarlo asentaba una
 *    segunda comisión.
 *  - Una cuota anulada podía quedar como pagada.
 *  - La consulta a Mercado Pago tomaba el primer resultado aunque fuera de otra referencia o un rechazo posterior.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { prisma, resetPrisma } from "./_helpers/setup";
import { confirmarPago } from "../../src/lib/cobros-confirmacion";
import { MercadoPagoProvider } from "../../src/lib/pasarelas/mercadopago-provider";

const n = () => new Date().toISOString();
const cobro = { id: "pe-co", escuelaId: "pe-esc", concepto: "C", moneda: "ARS", tipo: "cuota", montoUnitario: 100 };

beforeEach(() => {
  resetPrisma();
  prisma.escuela.rows.push({ id: "pe-esc", name: "E", isDeleted: false, comisionPct: 6, estadoVerificacion: "verificada", createdAt: n() } as never);
  prisma.cobroEscuela.rows.push({ ...cobro, createdAt: n() } as never);
});

const sembrar = (estadoPago: string, estadoCuota: string) => {
  prisma.pago.rows.push({ id: "pe-pago", provider: "mercadopago", providerRef: "cuota:pe-cu:1", estado: estadoPago, montoBruto: 100, createdAt: n(), updatedAt: n() } as never);
  prisma.cuotaAlumno.rows.push({ id: "pe-cu", cobroId: "pe-co", alumnoId: "a", montoFinal: 100, estado: estadoCuota, pagoId: "pe-pago", createdAt: n(), updatedAt: n() } as never);
};
const pago = () => prisma.pago.rows.find((p: any) => p.id === "pe-pago") as any;
const cuota = () => prisma.cuotaAlumno.rows.find((c: any) => c.id === "pe-cu") as any;

test("una cuota ya pagada no se vuelve a saldar ni asienta otra comisión", async () => {
  sembrar("fallida", "pagada");
  const r = await confirmarPago(pago(), cuota(), cobro as never, { actorId: "test" });
  assert.equal(r.alreadyConfirmed, true);
  assert.equal(prisma.transaccionEscuela.rows.length, 0);
});

test("una cuota anulada no pasa a pagada", async () => {
  sembrar("pendiente", "anulada");
  await confirmarPago(pago(), cuota(), cobro as never, { actorId: "test" });
  assert.equal(cuota().estado, "anulada");
  assert.equal(pago().estado, "pendiente");
});

test("una cuota pendiente se salda una sola vez", async () => {
  sembrar("pendiente", "pendiente");
  const a = await confirmarPago(pago(), cuota(), cobro as never, { actorId: "test" });
  const b = await confirmarPago(pago(), cuota(), cobro as never, { actorId: "test" });
  assert.equal(a.alreadyConfirmed, false);
  assert.equal(b.alreadyConfirmed, true);
  assert.equal(cuota().estado, "pagada");
  assert.equal(prisma.transaccionEscuela.rows.length, 1);
});

test("Mercado Pago: un rechazo posterior no tapa un pago aprobado, y se ignoran otras referencias", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ results: [
      { status: "approved", external_reference: "cuota:otra:1", transaction_amount: 1 },
      { status: "rejected", external_reference: "cuota:pe-cu:1", transaction_amount: 100 },
      { status: "approved", external_reference: "cuota:pe-cu:1", transaction_amount: 100 },
    ] }), { status: 200 })) as typeof fetch;
  try {
    const mp = new MercadoPagoProvider();
    assert.equal(await mp.checkStatus("cuota:pe-cu:1", { accessToken: "t" }), "pagada");
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ results: [{ status: "approved", external_reference: "cuota:otra:1" }] }), { status: 200 })) as typeof fetch;
    assert.equal(await mp.checkStatus("cuota:pe-cu:1", { accessToken: "t" }), null);
  } finally {
    globalThis.fetch = original;
  }
});
