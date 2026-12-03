/**
 * Auditoría 11/2026 (corrida 2) — GET /api/escuelas y /api/escuelas/:id devolvían la fila entera de todas las
 * escuelas (CUIT, domicilio, contacto, principal, verificación, comisiones) a cualquier usuario con sesión.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { prisma, resetPrisma, seedUser, tokenFor, startServer, jsonRequest } from "./_helpers/setup";

let baseUrl: string;
let close: () => Promise<void>;
before(async () => {
  const { escuelas } = await import("../../src/routes/escuelas");
  const s = await startServer([escuelas]);
  baseUrl = s.baseUrl;
  close = s.close;
});
after(async () => { if (close) await close(); });

const ESC = "aaaaaaaaaaaaaaaaaaaaaaaa";
const PRIVADOS = ["datosVerificacion", "directivoPrincipalId", "estadoVerificacion", "motivoRechazo", "comisionPct"];

beforeEach(() => {
  resetPrisma();
  const now = new Date().toISOString();
  prisma.escuela.rows.push({
    id: ESC, name: "Escuela", code: "ESC1", isDeleted: false, estadoVerificacion: "pendiente", directivoPrincipalId: "ed-dir",
    datosVerificacion: JSON.stringify({ cuit: "20123456789", domicilio: "Calle 1", contactoEmail: "dir@x.test" }),
    comisionPct: 6, branding: JSON.stringify({ logoUrl: "https://x.test/logo.png" }), createdAt: now,
  } as never);
  seedUser({ id: "ed-alu", role: "STUDENT", schoolId: null });
  seedUser({ id: "ed-dir", role: "DIRECTIVO", schoolId: ESC });
  seedUser({ id: "ed-admin", role: "ADMIN", schoolId: null });
  prisma.membresia.rows.push({ usuarioId: "ed-dir", escuelaId: ESC, rol: "DIRECTIVO", estado: "activa", fechaAlta: now } as never);
});

const sinPrivados = (o: Record<string, unknown>) => PRIVADOS.every((k) => !(k in o));

test("un usuario cualquiera ve solo id, nombre, código y branding", async () => {
  const t = tokenFor({ id: "ed-alu", role: "STUDENT", schoolId: null });
  const lista = await jsonRequest(baseUrl, "GET", "/api/escuelas", { token: t });
  assert.equal(lista.status, 200);
  const item = (lista.body as { items: Array<Record<string, unknown>> }).items[0];
  assert.ok(sinPrivados(item), JSON.stringify(item));
  assert.equal(item.name, "Escuela");
  assert.deepEqual(item.branding, { logoUrl: "https://x.test/logo.png" });
  const det = await jsonRequest(baseUrl, "GET", `/api/escuelas/${ESC}`, { token: t });
  assert.equal(det.status, 200);
  assert.ok(sinPrivados(det.body as Record<string, unknown>), JSON.stringify(det.body));
  assert.equal(JSON.stringify(det.body).includes("20123456789"), false);
});

test("el directivo de la escuela y el admin ven la fila completa", async () => {
  const dir = await jsonRequest(baseUrl, "GET", `/api/escuelas/${ESC}`, { token: tokenFor({ id: "ed-dir", role: "DIRECTIVO", schoolId: ESC }) });
  assert.equal((dir.body as Record<string, unknown>).estadoVerificacion, "pendiente");
  const adm = await jsonRequest(baseUrl, "GET", "/api/escuelas", { token: tokenFor({ id: "ed-admin", role: "ADMIN", schoolId: null }) });
  assert.ok("datosVerificacion" in (adm.body as { items: Array<Record<string, unknown>> }).items[0]);
});

test("el branding solo acepta imágenes https o subidas a la plataforma", async () => {
  const t = tokenFor({ id: "ed-dir", role: "DIRECTIVO", schoolId: ESC });
  for (const logoUrl of ["javascript:alert(1)", "data:image/png;base64,AAAA", "http://x.test/a.png"]) {
    const r = await jsonRequest(baseUrl, "PATCH", `/api/escuelas/${ESC}/branding`, { token: t, body: { logoUrl } });
    assert.equal(r.status, 400, logoUrl);
  }
  for (const logoUrl of ["https://x.test/a.png", "/api/media/0123456789abcdef0123456789abcdef.png"]) {
    const r = await jsonRequest(baseUrl, "PATCH", `/api/escuelas/${ESC}/branding`, { token: t, body: { logoUrl } });
    assert.equal(r.status, 200, `${logoUrl}: ${JSON.stringify(r.body)}`);
  }
});
