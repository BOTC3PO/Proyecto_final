/**
 * Auditoría 11/2026 (corrida 2) — ciclo de vida de membresías.
 *  - Un principal dado de baja seguía aprobando pedidos para ser DIRECTIVO (se miraba solo
 *    `escuelas.directivoPrincipalId`, que no se borra al revocar).
 *  - Aceptar una invitación de un rol revocado la dejaba «aceptada» sin membresía (500).
 *  - `rol-alumno` usaba `usuarios.escuelaId`, que tampoco se limpia al revocar.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { prisma, resetPrisma, seedUser, tokenFor, startServer, jsonRequest } from "./_helpers/setup";

const ESC = "mb-esc";
let baseUrl: string;
let close: () => Promise<void>;
const nowIso = () => new Date().toISOString();

before(async () => {
  const { invitaciones } = await import("../../src/routes/invitaciones");
  const { auth } = await import("../../src/routes/auth");
  const s = await startServer([invitaciones, auth]);
  baseUrl = s.baseUrl;
  close = s.close;
});
after(async () => { if (close) await close(); });

const membresia = (usuarioId: string, rol: string, estado = "activa") =>
  prisma.membresia.rows.push({ id: `m-${usuarioId}-${rol}`, usuarioId, escuelaId: ESC, rol, estado, fechaAlta: nowIso() } as never);

beforeEach(() => {
  resetPrisma();
  (prisma.invitacionRol as unknown as { rows: unknown[] }).rows = [];
  prisma.escuela.rows.push({ id: ESC, name: "E", isDeleted: false, estadoVerificacion: "verificada", directivoPrincipalId: "mb-principal", createdAt: nowIso() } as never);
  seedUser({ id: "mb-principal", role: "DIRECTIVO", schoolId: ESC });
  seedUser({ id: "mb-cómplice", role: "USER", schoolId: null });
  membresia("mb-principal", "DIRECTIVO");
});

const pedirDirectivo = async () => {
  const r = await jsonRequest(baseUrl, "POST", "/api/invitaciones", {
    token: tokenFor({ id: "mb-cómplice", role: "USER", schoolId: null }),
    body: { rol: "DIRECTIVO", escuelaId: ESC },
  });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  return (r.body as { id: string }).id;
};
const responder = (id: string, token: string) =>
  jsonRequest(baseUrl, "POST", `/api/invitaciones/${id}/responder`, { token, body: { aceptar: true } });

test("el principal vigente aprueba un pedido de DIRECTIVO", async () => {
  const id = await pedirDirectivo();
  const r = await responder(id, tokenFor({ id: "mb-principal", role: "DIRECTIVO", schoolId: ESC }));
  assert.equal(r.status, 200, JSON.stringify(r.body));
});

test("un principal con la membresía dada de baja ya no aprueba", async () => {
  const id = await pedirDirectivo();
  (prisma.membresia.rows.find((m: any) => m.usuarioId === "mb-principal") as { estado: string }).estado = "revocada";
  const fila = prisma.usuario.rows.find((u: any) => u.id === "mb-principal") as Record<string, unknown>;
  fila.roles = ["USER"]; fila.role = "USER";
  const r = await responder(id, tokenFor({ id: "mb-principal", role: "USER", schoolId: null }));
  assert.equal(r.status, 403);
  assert.equal(prisma.membresia.rows.some((m: any) => m.usuarioId === "mb-cómplice"), false);
});

test("aceptar un rol que la persona tiene revocado: 409 y la invitación sigue pendiente", async () => {
  membresia("mb-cómplice", "DIRECTIVO", "revocada");
  const id = await pedirDirectivo();
  const r = await responder(id, tokenFor({ id: "mb-principal", role: "DIRECTIVO", schoolId: ESC }));
  assert.equal(r.status, 409);
  assert.equal((prisma.invitacionRol.rows.find((f: any) => f.id === id) as { estado: string }).estado, "pendiente");
});

test("rol-alumno: con membresía activa se suma; sin ella, o con el rol de alumno revocado, no", async () => {
  const conEscuela = (id: string) => { seedUser({ id, role: "TEACHER", schoolId: ESC }); };
  conEscuela("mb-doc");
  membresia("mb-doc", "TEACHER");
  const ok = await jsonRequest(baseUrl, "POST", "/api/auth/rol-alumno", { token: tokenFor({ id: "mb-doc", role: "TEACHER", schoolId: ESC }) });
  assert.equal(ok.status, 201, JSON.stringify(ok.body));

  conEscuela("mb-ex");
  membresia("mb-ex", "TEACHER", "revocada");
  const ex = await jsonRequest(baseUrl, "POST", "/api/auth/rol-alumno", { token: tokenFor({ id: "mb-ex", role: "TEACHER", schoolId: ESC }) });
  assert.notEqual(ex.status, 201);
  assert.equal(prisma.membresia.rows.some((m: any) => m.usuarioId === "mb-ex" && m.rol === "STUDENT"), false);

  conEscuela("mb-alu");
  membresia("mb-alu", "TEACHER");
  membresia("mb-alu", "STUDENT", "revocada");
  const alu = await jsonRequest(baseUrl, "POST", "/api/auth/rol-alumno", { token: tokenFor({ id: "mb-alu", role: "TEACHER", schoolId: ESC }) });
  assert.equal(alu.status, 409);
});
