/**
 * Auditoría 11/2026 (corrida 2) — un docente creaba un módulo con id `economia_inflacion` y prendía o apagaba la
 * inflación de toda la plataforma. Ahora esos interruptores son solo del ADMIN y los ids están reservados.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { prisma, resetPrisma, seedUser, tokenFor, startServer, jsonRequest } from "./_helpers/setup";

let baseUrl: string;
let close: () => Promise<void>;
before(async () => {
  const { economia } = await import("../../src/routes/economia");
  const { modulos } = await import("../../src/routes/modulos");
  const s = await startServer([economia, modulos]);
  baseUrl = s.baseUrl;
  close = s.close;
});
after(async () => { if (close) await close(); });

beforeEach(() => {
  resetPrisma();
  (prisma.economiaModulo as unknown as { rows: unknown[] }).rows = [];
  seedUser({ id: "em-dir", role: "DIRECTIVO", schoolId: "em-esc" });
  seedUser({ id: "em-admin", role: "ADMIN", schoolId: null });
});

const tDir = () => tokenFor({ id: "em-dir", role: "DIRECTIVO", schoolId: "em-esc" });

test("un directivo no puede crear un módulo con id economia_*", async () => {
  const now = new Date().toISOString();
  const r = await jsonRequest(baseUrl, "POST", "/api/modulos", {
    token: tDir(),
    body: { id: "economia_inflacion", title: "x", description: "x", subject: "Matemática", category: "practica", level: "1", durationMinutes: 10, visibility: "privado", createdBy: "em-dir", schoolId: "em-esc", dependencies: [], quizzes: [], createdAt: now, updatedAt: now },
  });
  assert.equal(r.status, 403, JSON.stringify(r.body));
  assert.match(String((r.body as { error?: string }).error), /reservado/);
});

test("aunque el módulo exista y sea suyo, el interruptor macro es solo del ADMIN", async () => {
  prisma.modulo.rows.push({ id: "economia_inflacion", titulo: "x", ownerUserId: "em-dir", schoolId: "em-esc", isDeleted: false } as never);
  const r = await jsonRequest(baseUrl, "PUT", "/api/economia/modulos/economia_inflacion", { token: tDir(), body: { activo: true } });
  assert.equal(r.status, 403);
  const a = await jsonRequest(baseUrl, "PUT", "/api/economia/modulos/economia_inflacion", { token: tokenFor({ id: "em-admin", role: "ADMIN", schoolId: null }), body: { activo: true } });
  assert.equal(a.status, 200, JSON.stringify(a.body));
});
