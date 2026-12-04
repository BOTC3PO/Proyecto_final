/**
 * PLAN-CUESTIONARIOS — "Mis cuestionarios".
 *
 * Página índice del sistema de cuestionarios (Tiza): lista los quizzes
 * sueltos del docente Y los que viven dentro de sus módulos
 * (`GET /api/quizzes?scope=todos`). Cada cuestionario se abre en el
 * editor Tiza (`/plantillas/nueva?quizId=…`), donde la plantilla-config
 * "Configuraciones" edita título/tipo/visibilidad/evaluación (PLAN-Z).
 *
 * Las PLANTILLAS son otra cosa (piezas individuales, `/plantillas`):
 * esta página es sólo de cuestionarios.
 */

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import {
  crearQuizSuelto,
  deleteQuiz,
  listarCuestionarios,
  restaurarCuestionario,
  type CuestionarioListItem,
  type QuizMetaTipo,
} from "../domain/quiz/quizPreguntasApi";
import { nombreMateria } from "../lib/nombreMateria";

const TIPO_LABEL_KEY: Record<QuizMetaTipo, string> = {
  practica: "profesorEvaluaciones.practica",
  formal: "cuestionariosIndex.evaluacionFormal",
  evaluacion: "cuestionariosIndex.evaluacionFormal", // alias legacy de "formal"
  competencia: "quizConfigPanel.competencia",
};

// evaluación/competencia usan --c-tipo-* (index.css): mezclan warning/
// success hacia --c-text para seguir siendo legibles en temas oscuros.
const TIPO_BADGE: Record<QuizMetaTipo, string> = {
  practica: "bg-[var(--c-info-soft,#dbeafe)] text-[var(--c-info,#2563eb)]",
  formal: "bg-[var(--c-tipo-evaluacion-soft,#fef3c7)] text-[var(--c-tipo-evaluacion,#b45309)]",
  evaluacion: "bg-[var(--c-tipo-evaluacion-soft,#fef3c7)] text-[var(--c-tipo-evaluacion,#b45309)]",
  competencia: "bg-[var(--c-tipo-competencia-soft,#dcfce7)] text-[var(--c-tipo-competencia,#15803d)]",
};

function tizaHref(quizId: string): string {
  return `/plantillas/nueva?quizId=${encodeURIComponent(quizId)}&returnTo=${encodeURIComponent("/cuestionarios")}`;
}

function CuestionarioCard({
  item,
  archived,
  busy,
  onToggleArchive,
}: {
  item: CuestionarioListItem;
  archived: boolean;
  busy: boolean;
  onToggleArchive: (item: CuestionarioListItem) => void;
}) {
  const { t, lang } = useI18n();
  const updated = new Date(item.updatedAt);
  return (
    <article
      className={`rounded-xl border border-[var(--c-border,#e2e8f0)] bg-[var(--c-surface,white)] p-4 shadow-sm hover:shadow transition-shadow ${archived ? "opacity-60" : ""}`}
      data-testid="cuestionario-card"
    >
      <header className="flex items-start justify-between gap-3">
        <Link to={tizaHref(item.id)} className="flex-1 min-w-0 group" data-testid="cuestionario-card-link">
          <h3 className="font-semibold text-sm truncate group-hover:text-[var(--c-primary,#3b82f6)]">
            {item.title}
          </h3>
          {item.materia && (
            <p className="text-xs text-[var(--c-muted,#64748b)]">{nombreMateria(item.materia)}</p>
          )}
        </Link>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
            TIPO_BADGE[item.type] ?? "bg-[var(--c-bg,#f8fafc)] text-[var(--c-muted,#64748b)]"
          }`}
        >
          {TIPO_LABEL_KEY[item.type] ? t(TIPO_LABEL_KEY[item.type]) : item.type}
        </span>
      </header>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--c-muted,#64748b)]">
        <span>
          {item.cantidadPreguntas === 0
            ? t("cuestionariosIndex.sinPreguntas")
            : `${item.cantidadPreguntas} ${item.cantidadPreguntas === 1 ? t("comun.pregunta") : t("comun.preguntas")}`}
        </span>
        <span aria-hidden="true">·</span>
        {item.moduleId ? (
          <Link
            to={`/modulos/${item.moduleId}/editar`}
            className="text-[var(--c-primary,#3b82f6)] hover:underline"
            data-testid="cuestionario-modulo-link"
          >
            📦 {item.moduleTitle ?? t("profesorCalificaciones.modulo")}
          </Link>
        ) : (
          <span data-testid="cuestionario-suelto-badge">{t("cuestionariosIndex.sueltoSinModulo")}</span>
        )}
      </div>
      <footer className="mt-3 flex items-center justify-between gap-2 text-[10px] text-[var(--c-muted,#64748b)]">
        <span>{t("comun.actualizado")} {updated.toLocaleDateString(lang)}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleArchive(item)}
            disabled={busy}
            className="rounded-md border border-[var(--c-border,#e2e8f0)] px-2 py-1 text-[10px] font-medium text-[var(--c-muted,#64748b)] hover:bg-[var(--c-bg,#f8fafc)] disabled:opacity-60"
            data-testid={archived ? "cuestionario-restaurar" : "cuestionario-archivar"}
          >
            {busy
              ? (archived ? t("cuestionariosIndex.restaurando") : t("cuestionariosIndex.archivando"))
              : (archived ? t("cuestionariosIndex.restaurar") : t("cuestionariosIndex.archivar"))}
          </button>
          <Link
            to={tizaHref(item.id)}
            className="rounded-md bg-[var(--c-primary,#3b82f6)] px-2 py-1 text-[10px] font-medium text-white hover:opacity-90"
          >{t("cuestionariosIndex.abrirEnElEditor")}</Link>
        </div>
      </footer>
    </article>
  );
}

export default function CuestionariosIndex() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [items, setItems] = useState<CuestionarioListItem[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [archivados, setArchivados] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    setStatus("loading");
    listarCuestionarios({ archivados })
      .then((res) => {
        setItems(res);
        setStatus("ready");
      })
      .catch((err) => {
        setStatus("error");
        setErrorMessage(err instanceof Error ? err.message : t("comun.errorDeCarga"));
      });
  }, [archivados]);

  const handleToggleArchive = async (item: CuestionarioListItem) => {
    if (!archivados && !window.confirm(t("cuestionariosIndex.confirmarArchivar"))) return;
    setBusyId(item.id);
    try {
      if (archivados) {
        await restaurarCuestionario(item.id);
      } else {
        await deleteQuiz(item.id);
      }
      // El item deja de pertenecer a la vista actual apenas cambia de
      // estado (archivado ↔ activo) — sacarlo local evita un refetch.
      setItems((prev) => prev.filter((it) => it.id !== item.id));
    } catch (err) {
      window.alert(
        err instanceof Error
          ? err.message
          : t(archivados ? "cuestionariosIndex.noSePudoRestaurar" : "cuestionariosIndex.noSePudoArchivar"),
      );
    } finally {
      setBusyId(null);
    }
  };

  // Filtro local por título/materia/módulo — la lista es del propio
  // docente, no hace falta paginar/filtrar server-side todavía.
  const visibles = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(needle) ||
        it.materia.toLowerCase().includes(needle) ||
        (it.moduleTitle ?? "").toLowerCase().includes(needle),
    );
  }, [items, q]);

  const handleNuevo = async () => {
    setCreating(true);
    try {
      const { id } = await crearQuizSuelto();
      navigate(tizaHref(id));
    } catch (err) {
      setCreating(false);
      window.alert(
        err instanceof Error ? err.message : t("cuestionariosIndex.noSePudoCrearEl"),
      );
    }
  };

  return (
    <div className="page-main min-h-screen bg-[var(--c-bg,#f8fafc)] p-6" data-testid="cuestionarios-index">
      <div className="mx-auto max-w-6xl space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{t("nav.cuestionarios")}</h1>
            <p className="mt-0.5 text-xs text-[var(--c-muted,#64748b)]">
              {t("cuestionariosIndex.tusCuestionariosSueltosYLos")}{" "}
              <Link to="/plantillas" className="text-[var(--c-primary,#3b82f6)] hover:underline">{t("nav.plantillas")}</Link>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleNuevo()}
            disabled={creating}
            className="rounded-md bg-[var(--c-primary,#3b82f6)] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
            data-testid="nuevo-cuestionario"
          >
            {creating ? t("comun.creando") : t("cuestionariosIndex.nuevoCuestionario")}
          </button>
        </header>

        <section className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            placeholder={t("cuestionariosIndex.buscarPorTituloMateriaO")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 min-w-[12rem] rounded-md border border-[var(--c-border,#e2e8f0)] bg-[var(--c-surface,white)] px-3 py-1.5 text-sm"
          />
          <label className="flex items-center gap-1.5 text-xs text-[var(--c-muted,#64748b)] whitespace-nowrap">
            <input
              type="checkbox"
              checked={archivados}
              onChange={(e) => setArchivados(e.target.checked)}
            />
            {t("cuestionariosIndex.verArchivados")}
          </label>
        </section>

        {status === "loading" && (
          <p className="text-sm text-[var(--c-muted,#64748b)] animate-pulse">{t("comun.cargando")}</p>
        )}
        {status === "error" && <p className="text-sm text-red-600">{errorMessage}</p>}
        {status === "ready" && visibles.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-[var(--c-border,#e2e8f0)] py-10 text-center">
            <p className="text-sm text-[var(--c-muted,#64748b)]">
              {items.length > 0
                ? t("cuestionariosIndex.ningunCuestionarioCoincideConLa")
                : archivados
                  ? t("cuestionariosIndex.noHayArchivados")
                  : t("cuestionariosIndex.todaviaNoCreasteCuestionarios")}
            </p>
            {items.length === 0 && !archivados && (
              <button
                type="button"
                onClick={() => void handleNuevo()}
                disabled={creating}
                className="mt-3 inline-block text-sm text-[var(--c-primary,#3b82f6)] hover:underline disabled:opacity-60"
              >{t("cuestionariosIndex.crearElPrimero")}</button>
            )}
          </div>
        )}
        {status === "ready" && visibles.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibles.map((it) => (
              <CuestionarioCard
                key={it.id}
                item={it}
                archived={archivados}
                busy={busyId === it.id}
                onToggleArchive={(item) => void handleToggleArchive(item)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
