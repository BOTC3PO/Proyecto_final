/**
 * Auditoría 11/2026 (corrida 2) — un alumno se marcaba un módulo «completado» con POST /api/progreso y así
 * salteaba los candados por dependencias del docente.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { prisma, resetPrisma, seedUser, tokenFor, startServer, jsonRequest } from "./_helpers/setup";

let baseUrl: string;
let close: () => Promise<void>;
before(async () => {
  const { quizAttempts } = await import("../../src/routes/quiz-attempts");
  const { progreso } = await import("../../src/routes/progreso");
  const s = await startServer([quizAttempts, progreso]);
  baseUrl = s.baseUrl;
  close = s.close;
});
after(async () => { if (close) await close(); });

const n = () => new Date().toISOString();
beforeEach(() => {
  resetPrisma();
  prisma.progresoModulo.rows = [];
  seedUser({ id: "pa-doc", role: "TEACHER", schoolId: "pa-esc" });
  seedUser({ id: "pa-alu", role: "STUDENT", schoolId: "pa-esc" });
  const mod = (id: string, dependencies: string | null) =>
    prisma.modulo.rows.push({ id, slug: id, titulo: id, descripcion: "", visibility: "privado", schoolId: "pa-esc", ownerUserId: "pa-doc", dependencies, isDeleted: false, defaultQuestionCount: 1, createdAt: n(), updatedAt: n() } as never);
  mod("pa-prev", null);
  mod("pa-act", JSON.stringify([{ id: "pa-prev", type: "required" }]));
  prisma.quiz.rows.push({ id: "pa-qz", moduleId: "pa-act", title: "Q", currentVersionId: "pa-qv", isActive: true, createdAt: n(), updatedAt: n() } as never);
  prisma.quizVersion.rows.push({ id: "pa-qv", quizId: "pa-qz", versionNumber: 1, questions: [{ id: "q0", prompt: "P", answerKey: "c", points: 1 }], generatorId: null, generatorVersion: null, params: null, count: 1, seedPolicy: 0, fixedSeed: "s", settings: null, createdAt: n(), createdBy: "pa-doc" } as never);
});

const tAlu = () => tokenFor({ id: "pa-alu", role: "STUDENT", schoolId: "pa-esc" });
const intento = () => jsonRequest(baseUrl, "POST", "/api/quiz-attempts", { token: tAlu(), body: { quizId: "pa-qz", moduleId: "pa-act" } });

test("marcarse «completado» se rechaza y el candado sigue", async () => {
  assert.equal((await intento()).status, 403);
  const p = await jsonRequest(baseUrl, "POST", "/api/progreso", {
    token: tAlu(),
    body: { usuarioId: "pa-alu", moduloId: "pa-prev", status: "completado", score: 999999, attempts: 0, completedAt: n() },
  });
  assert.equal(p.status, 403);
  assert.equal((await intento()).status, 403);
});

test("el progreso propio en curso se guarda sin puntaje ni intentos", async () => {
  const p = await jsonRequest(baseUrl, "POST", "/api/progreso", {
    token: tAlu(),
    body: { usuarioId: "pa-alu", moduloId: "pa-prev", status: "en_progreso", score: 999999, attempts: 7 },
  });
  assert.equal(p.status, 201, JSON.stringify(p.body));
  const fila = prisma.progresoModulo.rows[0] as { score?: number; attempts?: number; status: string };
  assert.equal(fila.status, "en_progreso");
  assert.equal(fila.score ?? null, null);
  assert.equal(fila.attempts ?? null, null);
});

test("módulo inexistente o aula ajena se rechazan", async () => {
  const sinModulo = await jsonRequest(baseUrl, "POST", "/api/progreso", { token: tAlu(), body: { usuarioId: "pa-alu", moduloId: "no-existe", status: "iniciado" } });
  assert.equal(sinModulo.status, 404);
  const aulaAjena = await jsonRequest(baseUrl, "POST", "/api/progreso", { token: tAlu(), body: { usuarioId: "pa-alu", moduloId: "pa-prev", aulaId: "aula-ajena", status: "iniciado" } });
  assert.equal(aulaAjena.status, 403);
});

test("un docente de la escuela sí registra la finalización", async () => {
  const p = await jsonRequest(baseUrl, "POST", "/api/progreso", {
    token: tokenFor({ id: "pa-doc", role: "TEACHER", schoolId: "pa-esc" }),
    body: { usuarioId: "pa-alu", moduloId: "pa-prev", status: "completado" },
  });
  assert.equal(p.status, 201, JSON.stringify(p.body));
  assert.equal((await intento()).status, 201);
});
