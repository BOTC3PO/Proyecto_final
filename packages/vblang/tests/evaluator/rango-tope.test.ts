/**
 * Auditoría 11/2026 — las plantillas se ejecutan en el servidor al corregir; un rango enorme bloqueaba la API.
 */
import { describe, expect, it } from "vitest";
import { evaluateExpr } from "../../src/evaluator/evaluator.js";
import { MAX_ELEMENTOS_POR_EVALUACION, MAX_ELEMENTOS_RANGO } from "../../src/evaluator/evaluator.js";
import { Scope } from "../../src/evaluator/scope.js";
import { makeCtx, parseExprOnly } from "./_helpers.js";

const evaluar = (src: string, ctx = makeCtx()) => evaluateExpr(parseExprOnly(src), new Scope({}), ctx);

describe("rangos con tope", () => {
  it("un rango dentro del tope anda", () => {
    expect((evaluar(`[for i in 1..${MAX_ELEMENTOS_RANGO}: i]`) as number[]).length).toBe(MAX_ELEMENTOS_RANGO);
  });

  it("un rango enorme se rechaza enseguida", () => {
    const inicio = Date.now();
    expect(() => evaluar("[for i in 1..4000000: i]")).toThrow(/rango demasiado largo/);
    expect(() => evaluar("[for i in 4000000..1: i]")).toThrow(/rango demasiado largo/);
    expect(Date.now() - inicio).toBeLessThan(200);
  });

  it("las comprensiones anidadas comparten el presupuesto de la evaluación", () => {
    expect(() => evaluar("[for i in 1..10000: [for j in 1..10000: j]]")).toThrow(/demasiados elementos/);
    expect(MAX_ELEMENTOS_POR_EVALUACION).toBeGreaterThanOrEqual(MAX_ELEMENTOS_RANGO);
  });
});
