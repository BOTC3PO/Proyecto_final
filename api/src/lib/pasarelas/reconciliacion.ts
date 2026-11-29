/**
 * PLAN-B Fase 4 — reconciliación: reintenta contra el provider los `Pago`
 * en `pendiente`/`en_proceso` más viejos que `maxAgeMinutes`, por si el
 * webhook nunca llegó (o llegó y se perdió). Usa `checkStatus` de cada
 * adapter (Fase 4 también) — mismo tratamiento pagada/fallida que el
 * webhook real en `routes/cobros.ts`.
 *
 * Los `Pago` con `provider: "manual"` no tienen adapter (se confirman a
 * mano vía `POST .../confirmar-pago`) — se saltean.
 */
import { prisma } from "../prisma";
import { filtroTitular, titularDeCobro } from "./titular";
import { ENV } from "../env";
import { getProvider } from "./index";
import { accessTokenDesdeCredenciales } from "../mercadopago-oauth";
import { confirmarPago } from "../cobros-confirmacion";
import { withAdvisoryLock } from "../pg-lock";

const now = () => new Date().toISOString();

export const reconciliarPagosPendientes = async (maxAgeMinutes = ENV.RECONCILIACION_PAGO_MAX_AGE_MINUTES) => {
  const umbral = new Date(Date.now() - maxAgeMinutes * 60 * 1000).toISOString();
  const pendientes = (
    await prisma.pago.findMany({
      where: { estado: { in: ["pendiente", "en_proceso"] } }
    })
  ).filter((p) => p.provider !== "manual" && p.providerRef && String(p.createdAt) < umbral);

  let confirmados = 0;
  let fallidos = 0;
  let sinCambios = 0;

  for (const pago of pendientes) {
    const adapter = getProvider(pago.provider);
    if (!adapter?.checkStatus || !pago.providerRef) {
      sinCambios++;
      continue;
    }

    // Los pagos de MercadoPago con split viven en la cuenta del vendedor —
    // hay que consultarlos con SU access_token (ver mercadopago-provider.ts).
    // Se busca acá (no en checkStatus) porque de paso sirve para confirmar
    // el pago más abajo, sin repetir las mismas consultas dos veces.
    const cuota = await prisma.cuotaAlumno.findFirst({ where: { pagoId: pago.id } });
    const cobro = cuota ? await prisma.cobroEscuela.findFirst({ where: { id: cuota.cobroId } }) : null;
    const accessToken = pago.provider === "mercadopago" && cobro ? await accessTokenDelVendedor(cobro) : null;

    let estado: string | null;
    try {
      estado = await adapter.checkStatus(pago.providerRef, { accessToken });
    } catch {
      estado = null;
    }

    if (estado === "pagada") {
      if (cuota && cobro) {
        // `checkStatus` sólo devuelve estado, no monto — no hay nada que
        // verificar acá. El control de monto vive en el webhook, que sí
        // lo reporta.
        await confirmarPago(pago as never, cuota, cobro, { actorId: "system:reconciliacion" });
        confirmados++;
      } else {
        sinCambios++;
      }
    } else if (estado === "fallida") {
      // Solo un pago todavía abierto pasa a fallida: uno ya cobrado o en revisión no se baja.
      await prisma.pago.updateMany({ where: { id: pago.id, estado: { in: ["pendiente", "en_proceso"] } }, data: { estado: "fallida", updatedAt: now() } });
      fallidos++;
    } else {
      sinCambios++;
    }
  }

  return { evaluados: pendientes.length, confirmados, fallidos, sinCambios };
};

/** Token del vendedor (la escuela o su cooperadora) para consultar sus pagos de Mercado Pago. */
export const accessTokenDelVendedor = async (cobro: { escuelaId: string; tipo?: string | null }): Promise<string | null> => {
  const pasarela = await prisma.escuelaPasarela.findFirst({
    where: { escuelaId: cobro.escuelaId, provider: "mercadopago", ...filtroTitular(titularDeCobro(cobro.tipo as never)) }
  });
  return accessTokenDesdeCredenciales(pasarela?.credencialesCifradas);
};

export const scheduleReconciliacionJob = () => {
  if (!ENV.RECONCILIACION_JOB_ENABLED) return;
  const intervalMs = Math.max(ENV.RECONCILIACION_JOB_INTERVAL_MINUTES, 5) * 60 * 1000;
  const runJob = async () => {
    try {
      // Advisory lock — evita confirmar/reintentar el mismo pago dos
      // veces si corren 2+ instancias del API (ver tareas_pendientes/
      // PLAN-escalabilidad-api.md).
      await withAdvisoryLock("pasarelas-reconciliacion", () => reconciliarPagosPendientes());
    } catch (error) {
      console.error("Reconciliación de pagos falló", error);
    }
  };
  runJob();
  setInterval(runJob, intervalMs);
};
