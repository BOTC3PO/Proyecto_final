import { prisma } from "./prisma";
import { getUnlocksDependencyIds, parseModuleDependencies, type DependenciesById } from "./module-dependencies";

type Dueno = { ownerUserId: string | null; schoolId: string | null };

const mismoDueno = (a: Dueno, b: Dueno | undefined) =>
  !!b && ((!!a.ownerUserId && a.ownerUserId === b.ownerUserId) || (!!a.schoolId && a.schoolId === b.schoolId));

/**
 * Las dependencias de todos los módulos, para calcular candados. Un `unlocks` vale solo si el módulo que lo
 * declara es del mismo dueño o de la misma escuela que el módulo al que apunta: antes un docente de
 * cualquier escuela agregaba `unlocks` hacia un módulo ajeno y lo bloqueaba para todos sus alumnos.
 */
export async function cargarMapaDependencias(): Promise<DependenciesById> {
  const filas = await prisma.modulo.findMany({
    where: { dependencies: { not: null } },
    select: { id: true, dependencies: true, ownerUserId: true, schoolId: true }
  });
  const parseadas = filas.map((f) => ({ ...f, deps: parseModuleDependencies(f.dependencies) }));
  const objetivos = [...new Set(parseadas.flatMap((f) => getUnlocksDependencyIds(f.deps)))];
  const info = objetivos.length
    ? await prisma.modulo.findMany({ where: { id: { in: objetivos } }, select: { id: true, ownerUserId: true, schoolId: true } })
    : [];
  const porId = new Map(info.map((i) => [i.id, i as Dueno]));
  return new Map(
    parseadas.map((f) => [
      f.id,
      f.deps.filter((d) => {
        const r = d as { type?: unknown; id?: unknown };
        return r?.type !== "unlocks" || mismoDueno(f as Dueno, porId.get(String(r.id)));
      })
    ])
  );
}
