import { randomUUID } from "node:crypto";
import { Router } from "express";
import { perteneceAEscuela } from "../lib/pertenece-escuela";
import { prisma } from "../lib/prisma";
import { validarCuerpo } from "../lib/validar";
import { CuotaCheckoutSchema, DelegacionCobrosSchema, CryptomusHabilitarSchema } from "../schema/escrituras";
import { leerPagina, recortar } from "../lib/paginacion";
import { bloquearSiNoVerificada, puedeEmitirCobros, esDirectivoPrincipal } from "../lib/escuela-verificacion";
import { recordAuditLog } from "../lib/audit-log";
import { requireUser } from "../lib/user-auth";
import { hasRole } from "../lib/roles";
import { whereSoloAlumnosReales } from "../lib/inscripcion-prueba";
import { ENV } from "../lib/env";
import { getProvider } from "../lib/pasarelas";
import { accessTokenDesdeCredenciales } from "../lib/mercadopago-oauth";
import { confirmarPago } from "../lib/cobros-confirmacion";
import { accessTokenDelVendedor } from "../lib/pasarelas/reconciliacion";
import { enviarPush } from "../lib/push";
import { filtroTitular, titularDeCobro } from "../lib/pasarelas/titular";
import { CobroCreateSchema, CobroPublicarSchema, ConfigCobrosEscuelaSchema } from "../schema/cobros";
import { calcularMora, tasaEfectiva, topesMora, MORA_DIAS_GRACIA_MAX, type ConfigMora } from "../lib/mora";
import {
  calcularComision,
  cargarParamsComision,
  contarAlumnosEscuela,
  esCobroVoluntario,
  COMISION_PCT_RANGO_APORTES
} from "../lib/comisiones";

export const cobros = Router();

type ReqUser = {
  id?: string;
  _id?: { toString?: () => string } | string;
  role?: string;
  roles?: string[];
  schoolId?: string | null;
};

const getRequesterId = (user?: ReqUser): string | null => {
  if (typeof user?.id === "string") return user.id;
  if (typeof user?._id === "string") return user._id;
  if (user?._id && typeof (user._id as { toString?: () => string }).toString === "function") {
    return (user._id as { toString: () => string }).toString();
  }
  return null;
};

// PLAN-B Fase 2 — quién puede crear/publicar cobros para una escuela:
// ADMIN (cualquier escuela) o DIRECTIVO de esa MISMA escuela. TEACHER no
// gestiona cobros (es un tema administrativo/directivo, no docente).
const puedeGestionarEscuela = (user: ReqUser | undefined, escuelaId: string): boolean => {
  if (hasRole(user, "ADMIN")) return true;
  return hasRole(user, "DIRECTIVO") && user?.schoolId === escuelaId;
};

const now = () => new Date().toISOString();

// POST /api/cobros — crear un cobro en estado "borrador".
// Body: CobroCreateSchema + `escuelaId` (requerido para ADMIN; un
// DIRECTIVO siempre crea para su propia escuela, ignora escuelaId del body).
cobros.post("/api/cobros", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const requesterId = getRequesterId(user);
  if (!requesterId) return res.status(401).json({ error: "no autenticado" });
  // Gate de rol ANTES de resolver escuelaId: un rol sin autoridad sobre
  // ningún cobro (ej. TEACHER) debe recibir 403, no un 400 por "faltó
  // escuelaId" (nunca iba a tener uno válido de todos modos).
  if (!hasRole(user, "ADMIN") && !hasRole(user, "DIRECTIVO")) {
    return res.status(403).json({ error: "forbidden" });
  }

  const escuelaId = hasRole(user, "DIRECTIVO") ? (user?.schoolId ?? null) : typeof req.body?.escuelaId === "string" ? req.body.escuelaId : null;
  if (!escuelaId) {
    return res.status(400).json({ error: "escuelaId requerido (o el usuario no tiene escuela asignada)" });
  }
  if (!puedeGestionarEscuela(user, escuelaId)) {
    return res.status(403).json({ error: "forbidden" });
  }

  const parsed = CobroCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "payload inválido", issues: parsed.error.issues });
  }

  const tipo = parsed.data.tipo ?? "cuota";
  if (tipo === "cooperadora") {
    const coop = await prisma.cooperadora.findFirst({ where: { escuelaId } });
    if (!coop || coop.estadoVerificacion !== "verificada") {
      return res.status(422).json({
        error: "Para cobrar la cooperadora, primero registrala y esperá que la verifiquen.",
        code: "COOPERADORA_NO_VERIFICADA"
      });
    }
  }
  if (esCobroVoluntario(tipo)) {
    // Los aportes voluntarios no pueden superar lo que permite la ley de la jurisdicción.
    const escuela = await prisma.escuela.findFirst({ where: { id: escuelaId }, select: { topeAporteLegal: true } });
    if (escuela?.topeAporteLegal != null && parsed.data.montoUnitario > escuela.topeAporteLegal) {
      return res.status(422).json({
        error: `el aporte voluntario no puede superar el tope legal de ${escuela.topeAporteLegal}`,
        code: "SUPERA_TOPE_APORTE"
      });
    }
  }

  const nowIso = now();
  const cobro = await prisma.cobroEscuela.create({
    data: {
      id: randomUUID(),
      escuelaId,
      tipo,
      concepto: parsed.data.concepto,
      descripcion: parsed.data.descripcion ?? null,
      montoUnitario: parsed.data.montoUnitario,
      moneda: parsed.data.moneda ?? "ARS",
      vencimiento: parsed.data.vencimiento ?? null,
      estado: "borrador",
      createdBy: requesterId,
      createdAt: nowIso,
      updatedAt: nowIso
    }
  });
  res.status(201).json(cobro);
});

// GET /api/cobros — cobros de la escuela del requester (DIRECTIVO) o de
// `?escuelaId=` (ADMIN).
cobros.get("/api/cobros", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  if (!hasRole(user, "ADMIN") && !hasRole(user, "DIRECTIVO")) {
    return res.status(403).json({ error: "forbidden" });
  }
  const queryEscuelaId = typeof req.query.escuelaId === "string" ? req.query.escuelaId : null;
  const escuelaId = hasRole(user, "DIRECTIVO") ? (user?.schoolId ?? null) : queryEscuelaId;
  if (!escuelaId) {
    return res.status(400).json({ error: "escuelaId requerido" });
  }
  if (!puedeGestionarEscuela(user, escuelaId)) {
    return res.status(403).json({ error: "forbidden" });
  }
  const pagina = leerPagina(req.query);
  res.json(
    recortar(
      await prisma.cobroEscuela.findMany({
        where: { escuelaId },
        orderBy: { createdAt: "desc" },
        take: pagina.take,
        skip: pagina.skip
      }),
      pagina
    )
  );
});

// GET /api/cobros/:id/cuotas — roster de cuotas de un cobro (seguimiento
// pagada/pendiente/vencida). Sólo staff de la escuela del cobro.
cobros.get("/api/cobros/:id/cuotas", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const cobro = await prisma.cobroEscuela.findFirst({ where: { id: req.params.id as string } });
  if (!cobro) return res.status(404).json({ error: "cobro no encontrado" });
  if (!puedeGestionarEscuela(user, cobro.escuelaId)) {
    return res.status(403).json({ error: "forbidden" });
  }
  const pagina = leerPagina(req.query);
  const { items: cuotas, ...paginacion } = recortar(
    await prisma.cuotaAlumno.findMany({
      where: { cobroId: cobro.id },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      take: pagina.take,
      skip: pagina.skip
    }),
    pagina
  );
  // Cuántas hay de cada estado y cuánto suman, sobre TODO el cobro (la lista de arriba es una página).
  const porEstado = await prisma.cuotaAlumno.groupBy({
    by: ["estado"],
    where: { cobroId: cobro.id },
    _count: { _all: true },
    _sum: { montoFinal: true }
  });
  const alumnoIds = cuotas.map((c) => c.alumnoId);
  const usuarios = alumnoIds.length
    ? await prisma.usuario.findMany({
        where: { id: { in: alumnoIds } },
        select: { id: true, fullName: true, username: true }
      })
    : [];
  const nombrePorId = new Map(usuarios.map((u) => [u.id, u.fullName || u.username || u.id]));
  res.json({
    cobro,
    cuotas: cuotas.map((c) => ({ ...c, alumnoNombre: nombrePorId.get(c.alumnoId) ?? c.alumnoId })),
    ...paginacion,
    resumen: porEstado.map((g) => ({ estado: g.estado, cantidad: g._count?._all ?? 0, monto: g._sum?.montoFinal ?? 0 }))
  });
});

// POST /api/cobros/:id/publicar — genera una CuotaAlumno por cada
// destinatario (alumnos STUDENT de un aula, y/o una lista explícita de
// alumnoIds) y pasa el cobro a "publicado". Sólo desde "borrador"
// (no re-publicable: agregar destinatarios a un cobro ya publicado queda
// para una iteración futura, evita choques con el índice único).
cobros.post("/api/cobros/:id/publicar", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const cobro = await prisma.cobroEscuela.findFirst({ where: { id: req.params.id as string } });
  if (!cobro) return res.status(404).json({ error: "cobro no encontrado" });
  if (!puedeGestionarEscuela(user, cobro.escuelaId)) {
    return res.status(403).json({ error: "forbidden" });
  }
  if (cobro.estado !== "borrador") {
    return res.status(409).json({ error: `el cobro ya está en estado ${cobro.estado}` });
  }
  // Publicar es emitir cuotas a familias: exige escuela verificada Y que
  // quien publica sea el directivo principal o tenga la delegación.
  if (await bloquearSiNoVerificada(res, cobro.escuelaId)) return;
  if (!(await puedeEmitirCobros(user, cobro.escuelaId))) {
    return res.status(403).json({ error: "sin permiso de cobro en esta escuela", code: "SIN_DELEGACION_COBROS" });
  }

  const parsed = CobroPublicarSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "payload inválido", issues: parsed.error.issues });
  }

  // Los destinatarios tienen que ser de la escuela del cobro: un aula de otra escuela o un alumno ajeno
  // rechazan el pedido entero (sin crear nada ni revelar nombres).
  const ajenos: string[] = [];
  for (const alumnoId of new Set(parsed.data.alumnoIds ?? [])) {
    if (!(await perteneceAEscuela(cobro.escuelaId, alumnoId))) ajenos.push(alumnoId);
  }
  if (parsed.data.aulaId) {
    const aula = await prisma.clase.findFirst({ where: { id: parsed.data.aulaId, isDeleted: { not: true } } });
    if (!aula || aula.escuelaId !== cobro.escuelaId) {
      return res.status(422).json({ error: "el aula no es de la escuela del cobro", code: "DESTINATARIO_AJENO" });
    }
  }
  if (ajenos.length) {
    return res.status(422).json({ error: "hay alumnos que no son de la escuela del cobro", code: "DESTINATARIO_AJENO" });
  }

  const alumnoIds = new Set<string>(parsed.data.alumnoIds ?? []);
  if (parsed.data.aulaId) {
    const miembros = await prisma.claseMiembro.findMany({
      where: { claseId: parsed.data.aulaId, rolEnClase: "STUDENT", ...whereSoloAlumnosReales() },
      select: { usuarioId: true }
    });
    miembros.forEach((m) => alumnoIds.add(m.usuarioId));
  }
  if (alumnoIds.size === 0) {
    return res.status(400).json({ error: "no se resolvió ningún alumno destinatario" });
  }

  // Auto-resolver `pagadorId`: si el alumno tiene un vínculo padre/madre
  // aprobado, la cuota queda visible directamente para ese padre además
  // del propio alumno (GET /api/cuotas/mias).
  const vinculos = await prisma.progresoModuloVinculo.findMany({
    where: { childId: { in: [...alumnoIds] }, estado: "aprobado" }
  });
  const pagadorPorAlumno = new Map(vinculos.map((v) => [v.childId, v.parentId]));

  const nowIso = now();
  const montosPersonalizados = parsed.data.montosPersonalizados ?? {};
  // Dos "publicar" simultáneos pasaban los dos el chequeo de "borrador" y chocaban contra el índice único
  // de (cobro, alumno) a mitad de camino. Ahora el cambio de estado es el reclamo (compare-and-swap) y
  // las cuotas se crean en la misma transacción: gana uno solo y, si algo falla, no queda nada a medias.
  const cuotasCreadas = await prisma.$transaction(async (tx) => {
    const reclamo = await tx.cobroEscuela.updateMany({
      where: { id: cobro.id, estado: "borrador" },
      data: { estado: "publicado", updatedAt: nowIso }
    });
    if (reclamo.count !== 1) return null;
    const filas = [...alumnoIds].map((alumnoId) => ({
      id: randomUUID(),
      cobroId: cobro.id,
      alumnoId,
      pagadorId: pagadorPorAlumno.get(alumnoId) ?? null,
      estado: "pendiente",
      montoFinal: montosPersonalizados[alumnoId] ?? cobro.montoUnitario,
      createdAt: nowIso,
      updatedAt: nowIso
    }));
    await tx.cuotaAlumno.createMany({ data: filas });
    return filas.length;
  });
  if (cuotasCreadas === null) {
    return res.status(409).json({ error: "el cobro ya fue publicado" });
  }
  // L4 — aviso a quien paga (familia vinculada o el propio alumno), sin montos ni nombres.
  void enviarPush(
    [...alumnoIds].map((id) => pagadorPorAlumno.get(id) ?? id),
    { titulo: "Virtual Book", cuerpo: "Hay una cuota nueva para pagar.", data: { pantalla: "pagos" } }
  );

  res.json({ ok: true, cobroId: cobro.id, cuotasCreadas });
});

// GET /api/cuotas/mias — la familia ve sus cuotas: propias (alumno) o de
// sus hijos vinculados (padre/madre aprobado), o donde figure como
// pagador explícito.
cobros.get("/api/cuotas/mias", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const requesterId = getRequesterId(user);
  if (!requesterId) return res.status(401).json({ error: "no autenticado" });

  const vinculos = await prisma.progresoModuloVinculo.findMany({
    where: { parentId: requesterId, estado: "aprobado" },
    select: { childId: true }
  });
  const childIds = vinculos.map((v) => v.childId);

  const cuotas = await prisma.cuotaAlumno.findMany({
    where: {
      OR: [
        { alumnoId: requesterId },
        { pagadorId: requesterId },
        ...(childIds.length > 0 ? [{ alumnoId: { in: childIds } }] : [])
      ]
    },
    orderBy: { createdAt: "desc" },
    take: 500
  });
  const cobroIds = [...new Set(cuotas.map((c) => c.cobroId))];
  const cobrosDocs = cobroIds.length
    ? await prisma.cobroEscuela.findMany({ where: { id: { in: cobroIds } } })
    : [];
  const cobroPorId = new Map(cobrosDocs.map((c) => [c.id, c]));
  const moraPorEscuela = await configMoraDe([...new Set(cobrosDocs.map((c) => c.escuelaId))]);
  const topes = await topesVigentes();

  const items = cuotas.map((c) => {
    const cobro = cobroPorId.get(c.cobroId) ?? null;
    const abierta = c.estado === "pendiente" || c.estado === "vencida" || c.estado === "en_proceso";
    const mora =
      cobro && abierta
        ? calcularMora(c.montoFinal, cobro.vencimiento, moraPorEscuela.get(cobro.escuelaId), { tipo: cobro.tipo, topes })
        : null;
    return {
      ...c,
      estado: mora?.vencida && c.estado === "pendiente" ? "vencida" : c.estado,
      interesMora: mora?.interesMora ?? 0,
      diasAtraso: mora?.diasAtraso ?? 0,
      montoAPagar: mora?.montoAPagar ?? c.montoFinal,
      cobro
    };
  });
  await marcarVencidas(items.filter((c, i) => c.estado === "vencida" && cuotas[i].estado === "pendiente").map((c) => c.id));
  res.json({ items });
});

// POST /api/cuotas/:id/checkout — crea (o reutiliza) el intento de pago
// de una cuota. Si la escuela conectó una pasarela (`EscuelaPasarela`
// activa), usa su `createCheckout` real (Fase 3: MP/Cryptomus) y
// devuelve la `url` para redirigir a la familia. Si no, cae a
// `provider: "manual"` (sin url — el flujo se confirma a mano, staff-only,
// vía `POST .../confirmar-pago`) para no bloquear el cobro.
cobros.post("/api/cuotas/:id/checkout", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const requesterId = getRequesterId(user);
  if (!requesterId) return res.status(401).json({ error: "no autenticado" });

  const cuota = await prisma.cuotaAlumno.findFirst({ where: { id: req.params.id as string } });
  if (!cuota) return res.status(404).json({ error: "cuota no encontrada" });

  const esAlumno = cuota.alumnoId === requesterId;
  const esPagador = cuota.pagadorId === requesterId;
  let esPadreVinculado = false;
  if (!esAlumno && !esPagador) {
    const vinculo = await prisma.progresoModuloVinculo.findFirst({
      where: { parentId: requesterId, childId: cuota.alumnoId, estado: "aprobado" }
    });
    esPadreVinculado = Boolean(vinculo);
  }
  if (!esAlumno && !esPagador && !esPadreVinculado) {
    return res.status(403).json({ error: "forbidden" });
  }
  if (cuota.estado === "pagada" || cuota.estado === "anulada") {
    return res.status(409).json({ error: `la cuota ya está ${cuota.estado}` });
  }

  const cobro = await prisma.cobroEscuela.findFirst({ where: { id: cuota.cobroId } });
  if (!cobro) return res.status(404).json({ error: "cobro no encontrado" });
  // El interés se congela acá: lo que se le pide a la familia es la cuota más la mora de hoy.
  const configMora = (await configMoraDe([cobro.escuelaId])).get(cobro.escuelaId);
  const mora = calcularMora(cuota.montoFinal, cobro.vencimiento, configMora, { tipo: cobro.tipo, topes: await topesVigentes() });
  const montoAPagar = mora.montoAPagar;
  const desglose =
    mora.interesMora > 0
      ? { montoOriginal: cuota.montoFinal, interesMora: mora.interesMora }
      : { montoOriginal: null, interesMora: null };

  const checkout = validarCuerpo(CuotaCheckoutSchema, req, res);
  if (!checkout) return;
  const preferido = checkout.provider || null;
  // La plata de la cooperadora va a la cuenta de la cooperadora (asociación con CUIT propio), nunca a la de la
  // escuela; si la cooperadora no conectó su cuenta, el pago queda manual.
  const titular = titularDeCobro(cobro.tipo);
  const pasarelaCruda = await prisma.escuelaPasarela.findFirst({
    where: {
      escuelaId: cobro.escuelaId,
      activa: true,
      ...filtroTitular(titular),
      ...(titular === "cooperadora" ? { provider: "mercadopago" } : preferido ? { provider: preferido } : {})
    }
  });
  // Cryptomus sólo si el admin de plataforma lo habilitó para ESTA escuela:
  // es el único camino donde VB custodia fondos de terceros (liquida con
  // comisión pero dentro de su propia cuenta, y paga a la escuela a mano).
  // Si no está habilitado, el cobro cae a "manual" en vez de usarlo.
  const escuelaDelCobro = await prisma.escuela.findFirst({ where: { id: cobro.escuelaId } });
  const pasarela =
    pasarelaCruda?.provider === "cryptomus" && !escuelaDelCobro?.cryptomusHabilitado
      ? null
      : pasarelaCruda;

  // Arma un checkout contra el provider real (o cae a "manual" si no hay
  // pasarela / falla). MP no persiste la `url` de la preferencia — hay que
  // volver a pedirla cada vez que el cliente la necesita.
  const armarCheckout = async (): Promise<{ provider: string; providerRef: string; url: string | null }> => {
    let provider = "manual";
    let providerRef = `manual-${randomUUID()}`;
    let url: string | null = null;
    if (pasarela) {
      const adapter = getProvider(pasarela.provider);
      const escuela = adapter ? await prisma.escuela.findFirst({ where: { id: cobro.escuelaId } }) : null;
      if (adapter && escuela) {
        try {
          // La comisión se calcula sobre la cuota sin la mora: el interés es todo de la escuela.
          const comision = calcularComision(cuota.montoFinal, adapter.nombre, escuela, {
            alumnos: await contarAlumnosEscuela(escuela.id),
            tipo: cobro.tipo,
            params: await cargarParamsComision()
          });
          const checkout = await adapter.createCheckout({
            cuota: { id: cuota.id, montoFinal: montoAPagar, moneda: cobro.moneda, concepto: cobro.concepto },
            escuela: {
              id: escuela.id,
              nombre: escuela.name,
              comisionPct: comision.comisionPct,
              comisionMonto: comision.comisionVB,
              cuentaConectadaId: pasarela.cuentaConectadaId,
              accessToken: accessTokenDesdeCredenciales(pasarela.credencialesCifradas)
            },
            backUrl: ENV.APP_URL
          });
          provider = adapter.nombre;
          providerRef = checkout.providerRef;
          url = checkout.url;
        } catch (err) {
          // Un provider mal configurado (sin credenciales, escuela sin
          // conectar) no debe bloquear el cobro — cae a manual.
          console.warn(`[cobros] checkout con ${pasarela.provider} falló, cae a manual:`, err);
        }
      }
    }
    return { provider, providerRef, url };
  };

  // Idempotencia: si ya hay un Pago pendiente/en_proceso vigente para esta
  // cuota, no creamos otro — pero si es de un provider real (no "manual")
  // hay que regenerar la `url` (no se persiste) y actualizar el
  // `providerRef` en el mismo Pago para que el webhook/reconciliación
  // sigan encontrándolo.
  if (cuota.pagoId) {
    const existente = await prisma.pago.findFirst({ where: { id: cuota.pagoId } });
    if (existente && (existente.estado === "pendiente" || existente.estado === "en_proceso")) {
      // Si pasaron días, la mora creció: el pago vigente se actualiza al monto de hoy.
      const conMontoAlDia =
        Math.abs(existente.montoBruto - montoAPagar) > 0.001
          ? await prisma.pago.update({
              where: { id: existente.id },
              data: { montoBruto: montoAPagar, ...desglose, updatedAt: now() }
            })
          : existente;
      if (existente.provider === "manual") {
        return res.json({ pago: conMontoAlDia, url: null });
      }
      const fresh = await armarCheckout();
      if (!fresh.url) {
        return res.json({ pago: conMontoAlDia, url: null });
      }
      const actualizado = await prisma.pago.update({
        where: { id: existente.id },
        data: { providerRef: fresh.providerRef, updatedAt: now() }
      });
      return res.json({ pago: actualizado, url: fresh.url });
    }
  }

  const { provider, providerRef, url } = await armarCheckout();
  const nowIso = now();
  const pago = await prisma.pago.create({
    data: {
      id: randomUUID(),
      provider,
      providerRef,
      estado: "pendiente",
      montoBruto: montoAPagar,
      ...desglose,
      createdAt: nowIso,
      updatedAt: nowIso
    }
  });
  // Dos checkouts simultáneos de la misma cuota creaban dos pagos y el segundo pisaba al primero. El
  // vínculo se reclama con una condición (la cuota sigue con el pago que leímos, o sin pago); si perdimos, el pago que acabamos de
  // crear sobra y se devuelve el que ganó.
  const reclamo = await prisma.cuotaAlumno.updateMany({
    where: { id: cuota.id, pagoId: cuota.pagoId ?? null, estado: { notIn: ["pagada", "anulada"] } },
    data: { pagoId: pago.id, estado: "en_proceso", updatedAt: nowIso }
  });
  if (reclamo.count !== 1) {
    await prisma.pago.deleteMany({ where: { id: pago.id, estado: "pendiente" } });
    const actual = await prisma.cuotaAlumno.findFirst({ where: { id: cuota.id } });
    const ganador = actual?.pagoId ? await prisma.pago.findFirst({ where: { id: actual.pagoId } }) : null;
    if (!ganador || ganador.estado === "pagada") {
      return res.status(409).json({ error: "la cuota cambió mientras se iniciaba el pago; reintentá" });
    }
    return res.json({ pago: ganador, url: ganador.provider === "manual" ? null : url });
  }

  res.status(201).json({ pago, url });
});

// POST /api/cuotas/:id/confirmar-pago — reemplazo MANUAL (staff-only) del
// webhook del provider mientras la escuela no tiene pasarela conectada.
cobros.post("/api/cuotas/:id/confirmar-pago", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const cuota = await prisma.cuotaAlumno.findFirst({ where: { id: req.params.id as string } });
  if (!cuota) return res.status(404).json({ error: "cuota no encontrada" });
  const cobro = await prisma.cobroEscuela.findFirst({ where: { id: cuota.cobroId } });
  if (!cobro) return res.status(404).json({ error: "cobro no encontrado" });
  if (!puedeGestionarEscuela(user, cobro.escuelaId)) {
    return res.status(403).json({ error: "forbidden" });
  }
  if (await bloquearSiNoVerificada(res, cobro.escuelaId)) return;
  if (!(await puedeEmitirCobros(user, cobro.escuelaId))) {
    return res.status(403).json({ error: "sin permiso de cobro en esta escuela", code: "SIN_DELEGACION_COBROS" });
  }
  if (!cuota.pagoId) {
    return res.status(409).json({ error: "la cuota no tiene un pago iniciado (POST checkout primero)" });
  }
  const pago = await prisma.pago.findFirst({ where: { id: cuota.pagoId } });
  if (!pago) return res.status(404).json({ error: "pago no encontrado" });

  // Sin `montoReportado`: acá no hay pasarela que reporte nada, el staff
  // afirma que la plata entró por afuera. Por eso queda auditado con el
  // id real de quien lo afirma — es la ruta que más se presta a marcar
  // como pagada una cuota que nadie pagó.
  const resultado = await confirmarPago(pago, cuota, cobro, {
    actorId: getRequesterId(user) ?? "staff:desconocido"
  });
  res.json({ ok: true, ...resultado });
});

// Topes de la mora según la inflación anual de referencia que carga el administrador.
const topesVigentes = async () => topesMora((await cargarParamsComision()).inflacionAnualPct);

// Configuración de mora de varias escuelas de una vez (para listar cuotas de distintas escuelas).
const configMoraDe = async (escuelaIds: string[]): Promise<Map<string, ConfigMora>> => {
  if (escuelaIds.length === 0) return new Map();
  const filas = await prisma.escuela.findMany({
    where: { id: { in: escuelaIds } },
    select: { id: true, moraActiva: true, moraTasa: true, moraPeriodo: true, moraDiasGracia: true }
  });
  return new Map(filas.map((e) => [e.id, e]));
};

// Las cuotas pendientes que pasaron el vencimiento quedan "vencida" al leerlas (no hay tarea programada).
const marcarVencidas = async (ids: string[]) => {
  if (ids.length === 0) return;
  await prisma.cuotaAlumno.updateMany({
    where: { id: { in: ids }, estado: "pendiente" },
    data: { estado: "vencida", updatedAt: now() }
  });
};

type ConfigCobrosEscuela = ConfigMora & { comisionPctAportes: number; topeAporteLegal: number | null };

const configCobrosRespuesta = (e: ConfigCobrosEscuela, topes: ReturnType<typeof topesMora>) => {
  const { tasa, periodo } = tasaEfectiva(e, topes);
  return {
    moraActiva: e.moraActiva,
    moraTasa: tasa,
    moraPeriodo: periodo,
    moraDiasGracia: e.moraDiasGracia,
    comisionPctAportes: e.comisionPctAportes,
    topeAporteLegal: e.topeAporteLegal,
    limites: {
      moraTasaMax: topes,
      moraDiasGraciaMax: MORA_DIAS_GRACIA_MAX,
      comisionPctAportes: COMISION_PCT_RANGO_APORTES
    }
  };
};

// GET /api/escuelas/:escuelaId/config-cobros — interés por mora y aportes voluntarios de la escuela.
cobros.get("/api/escuelas/:escuelaId/config-cobros", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const escuelaId = req.params.escuelaId as string;
  if (!puedeGestionarEscuela(user, escuelaId)) return res.status(403).json({ error: "forbidden" });
  const escuela = await prisma.escuela.findFirst({ where: { id: escuelaId } });
  if (!escuela) return res.status(404).json({ error: "escuela no encontrada" });
  res.json(configCobrosRespuesta(escuela, await topesVigentes()));
});

// PUT /api/escuelas/:escuelaId/config-cobros — la dirección fija la mora (tasa mensual o anual, con tope) y
// la comisión de cooperadoras y aportes (0 a 1 %). Cambia lo que pagan las familias: queda auditado.
cobros.put("/api/escuelas/:escuelaId/config-cobros", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const escuelaId = req.params.escuelaId as string;
  if (!puedeGestionarEscuela(user, escuelaId)) return res.status(403).json({ error: "forbidden" });
  const parsed = ConfigCobrosEscuelaSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "payload inválido", issues: parsed.error.issues });
  const previo = await prisma.escuela.findFirst({ where: { id: escuelaId } });
  if (!previo) return res.status(404).json({ error: "escuela no encontrada" });

  const periodo = parsed.data.moraPeriodo ?? (previo.moraPeriodo === "anual" ? "anual" : "mensual");
  const tasa = parsed.data.moraTasa ?? previo.moraTasa;
  const topes = await topesVigentes();
  if (tasa > topes[periodo]) {
    return res.status(422).json({
      error: `la tasa ${periodo} no puede superar el ${topes[periodo]} % (60 % anual o 2 veces la inflación anual, lo que sea mayor)`,
      code: "MORA_TASA_EXCEDIDA"
    });
  }
  if ((parsed.data.moraDiasGracia ?? 0) > MORA_DIAS_GRACIA_MAX) {
    return res.status(422).json({ error: `los días de gracia no pueden superar ${MORA_DIAS_GRACIA_MAX}` });
  }
  const d = parsed.data;
  const actualizado = await prisma.escuela.update({
    where: { id: escuelaId },
    data: {
      moraTasa: tasa,
      moraPeriodo: periodo,
      ...(d.moraActiva !== undefined ? { moraActiva: d.moraActiva } : {}),
      ...(d.moraDiasGracia !== undefined ? { moraDiasGracia: d.moraDiasGracia } : {}),
      ...(d.comisionPctAportes !== undefined ? { comisionPctAportes: d.comisionPctAportes } : {}),
      ...(d.topeAporteLegal !== undefined ? { topeAporteLegal: d.topeAporteLegal } : {}),
      updatedAt: now()
    }
  });
  await recordAuditLog({
    actorId: getRequesterId(user) ?? "desconocido",
    action: "escuela.config_cobros_actualizada",
    targetType: "Escuela",
    targetId: escuelaId,
    metadata: { antes: configCobrosRespuesta(previo, topes), despues: configCobrosRespuesta(actualizado, topes) }
  });
  res.json(configCobrosRespuesta(actualizado, topes));
});

// POST /api/pasarelas/webhook/:provider — webhook real de cada pasarela
// (Fase 3). Necesita el body CRUDO para verificar la firma — ver el
// `express.raw` montado en index.ts para este prefijo antes de
// `express.json()` global.
cobros.post("/api/pasarelas/webhook/:provider", async (req, res) => {
  const adapter = getProvider(req.params.provider as string);
  if (!adapter) return res.status(404).json({ error: "provider desconocido" });

  const rawBody = Buffer.isBuffer(req.body)
    ? req.body.toString("utf8")
    : typeof req.body === "string"
      ? req.body
      : null;
  if (rawBody === null) return res.status(400).json({ error: "invalid payload" });

  const evento = adapter.verifyWebhook(rawBody, req.headers as Record<string, string | string[] | undefined>);
  if (!evento) return res.status(401).json({ error: "invalid signature" });

  const pago = await prisma.pago.findFirst({
    where: { provider: adapter.nombre, providerRef: evento.providerRef }
  });
  if (!pago) return res.status(404).json({ error: "pago no encontrado para ese providerRef" });

  const cuota = await prisma.cuotaAlumno.findFirst({ where: { pagoId: pago.id } });
  const cobro = cuota ? await prisma.cobroEscuela.findFirst({ where: { id: cuota.cobroId } }) : null;
  // Mercado Pago firma solo el id del aviso, no el cuerpo: el estado y el monto se consultan a la pasarela con
  // el token del vendedor de ESTE cobro. Antes se tomaban del cuerpo y un aviso firmado para otro pago podía
  // saldar cualquier cuota. Si no se puede consultar, queda para la reconciliación.
  let estado = evento.estado;
  let montoReportado = evento.montoBruto;
  if (adapter.consultarPago) {
    const accessToken = cobro && adapter.nombre === "mercadopago" ? await accessTokenDelVendedor(cobro) : null;
    let consulta: Awaited<ReturnType<NonNullable<typeof adapter.consultarPago>>> = null;
    try {
      consulta = await adapter.consultarPago(pago.providerRef ?? evento.providerRef, { accessToken });
    } catch {
      consulta = null;
    }
    if (!consulta) return res.json({ ok: true, pendiente: true });
    estado = consulta.estado;
    montoReportado = consulta.monto;
  }

  if (estado === "pagada") {
    if (cuota && cobro) {
      // `montoReportado` es lo que la pasarela dice haber cobrado — si no
      // llega a `cuota.montoFinal`, confirmarPago manda el pago a
      // revisión en vez de saldar la cuota (pago parcial).
      await confirmarPago(pago, cuota, cobro, {
        montoReportado,
        actorId: `system:webhook:${adapter.nombre}`
      });
    }
  } else if (estado === "fallida") {
    // Solo un pago todavía abierto pasa a fallida: uno ya cobrado o en revisión no se baja.
    await prisma.pago.updateMany({ where: { id: pago.id, estado: { in: ["pendiente", "en_proceso"] } }, data: { estado: "fallida", updatedAt: now() } });
  }

  res.json({ ok: true });
});

// PATCH /api/escuelas/:escuelaId/delegacion-cobros — el directivo PRINCIPAL
// habilita o quita el permiso de cobrar a otro directivo de su escuela.
//
// Hasta acá `Membresia.puedeCobrar` sólo se podía cambiar por SQL. La
// delegación habilita EMITIR y CONFIRMAR; conectar la pasarela sigue siendo
// exclusivo del principal, así que un delegado nunca puede redirigir la plata.
cobros.patch("/api/escuelas/:escuelaId/delegacion-cobros", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const escuelaId = req.params.escuelaId as string;
  const delegacion = validarCuerpo(DelegacionCobrosSchema, req, res);
  if (!delegacion) return;
  const { usuarioId, puedeCobrar } = delegacion;

  if (!puedeGestionarEscuela(user, escuelaId) || !(await esDirectivoPrincipal(user, escuelaId))) {
    return res.status(403).json({
      error: "sólo el directivo principal delega cobros",
      code: "SOLO_DIRECTIVO_PRINCIPAL"
    });
  }

  const { count } = await prisma.membresia.updateMany({
    where: { usuarioId, escuelaId, rol: "DIRECTIVO", estado: "activa" },
    data: { puedeCobrar, updatedAt: now() }
  });
  if (count === 0) {
    return res.status(422).json({
      error: "el usuario no es directivo activo de esa escuela",
      code: "NO_ES_DIRECTIVO"
    });
  }

  await recordAuditLog({
    actorId: getRequesterId(user) ?? "desconocido",
    action: puedeCobrar ? "cobros.delegacion_otorgada" : "cobros.delegacion_revocada",
    targetType: "Membresia",
    targetId: `${usuarioId}:${escuelaId}`,
    metadata: { escuelaId, usuarioId }
  });
  return res.json({ ok: true, puedeCobrar });
});

// PATCH /api/escuelas/:escuelaId/cryptomus — el admin de plataforma elige con
// qué escuelas asume la custodia de fondos que implica Cryptomus.
cobros.patch("/api/escuelas/:escuelaId/cryptomus", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  if (!hasRole(user, "ADMIN")) {
    return res.status(403).json({ error: "sólo el admin de plataforma", code: "SOLO_ADMIN" });
  }
  const escuelaId = req.params.escuelaId as string;
  const cripto = validarCuerpo(CryptomusHabilitarSchema, req, res);
  if (!cripto) return;
  const { habilitado } = cripto;

  const escuela = await prisma.escuela.findFirst({ where: { id: escuelaId } });
  if (!escuela) return res.status(404).json({ error: "escuela no encontrada" });

  await prisma.escuela.update({
    where: { id: escuelaId },
    data: { cryptomusHabilitado: habilitado, updatedAt: now() }
  });
  await recordAuditLog({
    actorId: getRequesterId(user) ?? "admin",
    action: habilitado ? "escuela.cryptomus_habilitado" : "escuela.cryptomus_deshabilitado",
    targetType: "Escuela",
    targetId: escuelaId,
    metadata: { antes: escuela.cryptomusHabilitado }
  });
  return res.json({ ok: true, cryptomusHabilitado: habilitado });
});

// GET /api/escuelas/:escuelaId/directivos — directivos de la escuela con su
// estado de delegación. Lo consume el panel del directivo principal para
// saber a quién le está dando (o sacando) el permiso de cobrar.
cobros.get("/api/escuelas/:escuelaId/directivos", requireUser, async (req, res) => {
  const user = req.user as ReqUser | undefined;
  const escuelaId = req.params.escuelaId as string;
  if (!puedeGestionarEscuela(user, escuelaId) || !(await esDirectivoPrincipal(user, escuelaId))) {
    return res.status(403).json({
      error: "sólo el directivo principal ve la delegación",
      code: "SOLO_DIRECTIVO_PRINCIPAL"
    });
  }

  const membresias = await prisma.membresia.findMany({
    where: { escuelaId, rol: "DIRECTIVO", estado: "activa" }
  });
  const ids = membresias.map((m) => m.usuarioId);
  const usuarios = ids.length
    ? await prisma.usuario.findMany({
        where: { id: { in: ids }, isDeleted: { not: true } },
        select: { id: true, fullName: true, username: true, email: true }
      })
    : [];
  const porId = new Map(usuarios.map((u) => [u.id, u]));
  const escuela = await prisma.escuela.findFirst({ where: { id: escuelaId } });

  return res.json({
    items: membresias.map((m) => {
      const u = porId.get(m.usuarioId);
      return {
        usuarioId: m.usuarioId,
        nombre: u?.fullName || u?.username || m.usuarioId,
        email: u?.email ?? null,
        puedeCobrar: m.puedeCobrar === true,
        // El principal siempre puede: no se muestra como delegación
        // revocable porque no lo es.
        esPrincipal: escuela?.directivoPrincipalId === m.usuarioId
      };
    })
  });
});
