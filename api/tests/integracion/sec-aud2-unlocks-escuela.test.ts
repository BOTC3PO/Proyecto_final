/**
 * Auditoría 11/2026 (corrida 2) — un `unlocks` hacia un módulo de otra escuela (u otro dueño) lo bloqueaba para
 * todos sus alumnos. Ahora solo cuenta si el que lo declara es del mismo dueño o de la misma escuela.
 */
process.env.NODE_ENV = "test";

import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { prisma, resetPrisma } from "./_helpers/setup";
import { dependenciasFaltantes } from "../../src/routes/quiz-attempts";

const now = () => new Date().toISOString();
const modulo = (id: string, owner: string, school: string | null, dependencies: unknown = null) =>
  prisma.modulo.rows.push({ id, slug: id, titulo: id, ownerUserId: owner, schoolId: school, visibility: "escuela", dependencies: dependencies ? JSON.stringify(dependencies) : null, isDeleted: false, createdAt: now(), updatedAt: now() } as never);

beforeEach(() => {
  resetPrisma();
  prisma.progresoModulo.rows = [];
  modulo("victima", "doc-a", "esc-a");
});

test("un unlocks desde otra escuela no bloquea el módulo", async () => {
  modulo("atk", "dir-b", "esc-b", [{ id: "victima", type: "unlocks" }]);
  assert.equal(await dependenciasFaltantes("alu-a", "victima"), null);
});

test("un unlocks de la misma escuela sí bloquea", async () => {
  modulo("previo", "doc-a2", "esc-a", [{ id: "victima", type: "unlocks" }]);
  assert.deepEqual(await dependenciasFaltantes("alu-a", "victima"), ["previo"]);
});

test("un unlocks del mismo dueño sin escuela (contenido de la plataforma) sí bloquea", async () => {
  modulo("ofi-1", "plataforma", null);
  modulo("ofi-0", "plataforma", null, [{ id: "ofi-1", type: "unlocks" }]);
  assert.deepEqual(await dependenciasFaltantes("alu-a", "ofi-1"), ["ofi-0"]);
});
