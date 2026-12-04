import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { solicitarCambioRol } from "../services/roles";
import { crearCuentaAlumnoPadre } from "../services/padres";
import { crearCuentaAlumnoStaff } from "../services/cuenta-alumno-staff";
import { useAuth } from "../auth/use-auth";
import { apiGet, apiPost } from "../lib/api";
import { useTheme, THEME_OPTIONS } from "../theme/ThemeContext";
import { useI18n } from "../i18n/I18nContext";
import { interpolar } from "../i18n/interpolar";
import { resolveMateria, MATERIA_FALLBACK } from "../domain/module/materia";
import LogroCard, { getTier } from "../ui/LogroCard";
import { esAppSinConexion } from "../lib/sinConexion";
import SincronizacionCard from "../components/SincronizacionCard";
import DatosDispositivoCard from "../components/DatosDispositivoCard";

type TipoDestino = "ALUMNO" | "PRINCIPAL" | "PADRE" | "ALUMNO_HIJO";

type PerfilData = {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
  escuelaId: string | null;
  createdAt: string | null;
  isBanned: boolean;
  warningCount: number;
  modulosCompletados: { publicos: number; privados: number; total: number };
  hijos: Array<{ id: string; nombre: string; usuario: string }>;
  // FASE 5 + FASE 6 — vínculo a la cuenta espejo/vinculada.
  //   - PADRE: el destino es la cuenta de padre del alumno (FASE 6).
  //   - ALUMNO: el destino es la cuenta espejo del padre (FASE 5).
  //   - PRINCIPAL: este user es el espejo y el destino es el principal.
  //   - ALUMNO_HIJO: este user es el padre y el destino es el alumno.
  cuentaVinculada?: { destinoUsuarioId: string; tipoDestino: TipoDestino } | null;
};

type ProgressItem = {
  moduloId: string;
  status: "iniciado" | "en_progreso" | "completado";
};

type ModuloBasico = {
  id: string;
  title: string;
  subject?: string;
  category?: string;
};

type FortalezaMateria = {
  materia: string;
  completados: number;
  total: number;
  porcentaje: number;
};

type Logro =
  | { id: string; kind: "binario"; label: string; descripcion: string; icono: string; obtenido: boolean }
  | { id: string; kind: "tier"; label: string; descripcion: string; icono: string; porcentaje: number };

/** "Dorado · 88%" / "¡Perfecto! Platino · 100%" / "No obtenido" (bloqueado). */
function tierLabelFor(porcentaje: number, t: (key: string) => string): string {
  const { tier, esPerfecto } = getTier(porcentaje);
  if (tier === "bloqueado") return t("perfil.noObtenido");
  const nombre = t(`perfil.logros.tier${tier.charAt(0).toUpperCase()}${tier.slice(1)}`);
  const base = `${nombre} · ${Math.round(porcentaje)}%`;
  return esPerfecto ? `${t("perfil.logros.perfecto")} ${base}` : base;
}

const ROLE_LABEL_KEY: Record<string, string> = {
  ADMIN: "perfil.administrador",
  USER: "matrizProgreso.alumno",
  TEACHER: "perfil.docente",
  PARENT: "register.rolPadre",
  DIRECTIVO: "comun.directivo",
  GUEST: "comun.invitado",
};

const ROLE_COLORS: Record<string, string> = {
  ADMIN: "bg-blue-100 text-blue-800",
  USER: "bg-emerald-100 text-emerald-800",
  TEACHER: "bg-violet-100 text-violet-800",
  PARENT: "bg-amber-100 text-amber-800",
  DIRECTIVO: "bg-slate-100 text-slate-800",
  GUEST: "bg-gray-100 text-gray-600",
};

export default function Perfil() {
  const [perfil, setPerfil] = useState<PerfilData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fortalezas, setFortalezas] =
    useState<FortalezaMateria[]>([]);
  const [logros, setLogros] = useState<Logro[]>([]);
  const [progresoStatus, setProgresoStatus] =
    useState<"idle" | "loading" | "ready">("idle");
  const [activeTab, setActiveTab] = useState<"perfil" | "progreso" | "logros" | "apariencia">("perfil");
  const navigate = useNavigate();
  const { theme, setTheme, availableThemes, isThemeOwned } = useTheme();
  const { lang, setLang, availableLanguages, t } = useI18n();

  useEffect(() => {
    let active = true;
    apiGet<PerfilData>("/api/perfil")
      .then((data) => { if (active) { setPerfil(data); setError(null); } })
      .catch((e: Error) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!perfil?.id) return;
    let active = true;
    setProgresoStatus("loading");

    Promise.all([
      apiGet<{ items: ModuloBasico[] }>("/api/modulos"),
      apiGet<{ items: ProgressItem[] }>(
        `/api/progreso?usuarioId=${perfil.id}`
      ),
    ])
      .then(([modulosRes, progressRes]) => {
        if (!active) return;

        const completadosIds = new Set(
          progressRes.items
            .filter((p) => p.status === "completado")
            .map((p) => p.moduloId)
        );

        // Agrupar por materia
        const porMateria = new Map<string, { total: number; completados: number }>();
        for (const m of modulosRes.items) {
          const materia = resolveMateria(m);
          const entry = porMateria.get(materia) ?? { total: 0, completados: 0 };
          entry.total += 1;
          if (completadosIds.has(m.id)) entry.completados += 1;
          porMateria.set(materia, entry);
        }

        const fortalezasCalc: FortalezaMateria[] = Array.from(porMateria.entries())
          .map(([materia, { total, completados }]) => ({
            materia,
            completados,
            total,
            porcentaje: total === 0 ? 0 : Math.round((completados / total) * 100),
          }))
          .filter((f) => f.completados > 0)
          .sort((a, b) => b.porcentaje - a.porcentaje);

        setFortalezas(fortalezasCalc);

        // Calcular logros
        const totalCompletados = completadosIds.size;
        const logrosCalc: Logro[] = [
          {
            id: "primer-modulo",
            kind: "binario",
            label: t("perfil.primerPaso"),
            descripcion: t("perfil.completasteTuPrimerModulo"),
            icono: "🎯",
            obtenido: totalCompletados >= 1,
          },
          {
            id: "cinco-modulos",
            kind: "binario",
            label: t("perfil.enCamino"),
            descripcion: t("perfil.completaste5Modulos"),
            icono: "📚",
            obtenido: totalCompletados >= 5,
          },
          {
            id: "diez-modulos",
            kind: "binario",
            label: t("perfil.estudioso"),
            descripcion: t("perfil.completaste10Modulos"),
            icono: "🏆",
            obtenido: totalCompletados >= 10,
          },
          {
            id: "veinticinco-modulos",
            kind: "binario",
            label: t("perfil.experto"),
            descripcion: t("perfil.completaste25Modulos"),
            icono: "⭐",
            obtenido: totalCompletados >= 25,
          },
          // Un logro tiereado por materia (reemplaza los pares dominio-/avanzado-
          // de antes: mismo dato `porcentaje`, una sola tarjeta con color/nivel
          // según la nota real en vez de 2 tarjetas binarias fijas en 75/100).
          ...fortalezasCalc
            .filter((f) => f.total >= 2 && f.porcentaje >= 60)
            .map((f): Logro => ({
              id: `materia-${f.materia.toLowerCase()}`,
              kind: "tier",
              label: interpolar(t("perfil.dominioMateria"), { materia: f.materia }),
              descripcion: interpolar(t("perfil.completasteTodosDe"), { materia: f.materia }),
              icono: "🎓",
              porcentaje: f.porcentaje,
            })),
        ];

        setLogros(logrosCalc);
        setProgresoStatus("ready");
      })
      .catch(() => {
        if (!active) return;
        setProgresoStatus("ready");
      });

    return () => { active = false; };
  }, [perfil?.id]);


  return (
    <div className="page-root min-h-screen bg-[var(--c-bg)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">

        {/* Estado de carga global */}
        {loading && (
          <div className="space-y-3">
            <div className="h-24 rounded-xl bg-[var(--c-surface)] border border-[var(--c-border)] animate-pulse" />
            <div className="h-48 rounded-xl bg-[var(--c-surface)] border border-[var(--c-border)] animate-pulse" />
          </div>
        )}
        {error && <p className="text-sm text-[var(--c-danger)]">{error}</p>}

        {!loading && !error && perfil && (
          <>
            {/* Card de usuario — siempre visible */}
            <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[var(--c-primary)] flex items-center justify-center text-[var(--c-on-primary)] text-xl font-semibold flex-shrink-0 select-none">
                {perfil.fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-base font-semibold text-[var(--c-text)] truncate">{perfil.fullName}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${ROLE_COLORS[perfil.role] ?? "bg-gray-100 text-gray-600"}`}>
                    {ROLE_LABEL_KEY[perfil.role] ? t(ROLE_LABEL_KEY[perfil.role]) : perfil.role}
                  </span>
                  {perfil.isBanned && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--c-danger)_12%,transparent)] text-[var(--c-danger)]">{t("perfil.suspendido")}</span>
                  )}
                </div>
                <p className="text-xs text-[var(--c-muted)] mt-0.5">@{perfil.username}</p>
                <p className="text-xs text-[var(--c-muted)]">{perfil.email}</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-[var(--c-border)]">
              {([
                { key: "perfil",      label: t("perfil.datos") },
                { key: "progreso",    label: t("nav.progreso") },
                { key: "logros",      label: t("perfil.logros") },
                // Apariencia siempre visible: aloja tema (gated adentro
                // por availableThemes.length > 1) e idioma (siempre hay
                // más de un idioma disponible).
                { key: "apariencia" as const, label: t("perfil.apariencia") },
              ] as { key: "perfil" | "progreso" | "logros" | "apariencia"; label: string }[]).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === key
                      ? "border-[var(--c-primary)] text-[var(--c-primary)]"
                      : "border-transparent text-[var(--c-muted)] hover:text-[var(--c-text)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* ── TAB: DATOS ── */}
            {activeTab === "perfil" && (
              <div className="space-y-3">
                {/* FIX-TEST4-ROLE-02 — antes un USER adulto no
                    tenía forma de auto-solicitar un cambio de rol.
                    Ahora hay un banner arriba de los datos
                    personales con un selector y un botón. El
                    back valida que sea mayor de 18 años y que
                    el rol no sea el actual. */}
                <RoleSolicitudBanner
                  currentRole={perfil.role}
                />
                {[
                  { label: t("perfil.nombreCompleto"), value: perfil.fullName },
                  { label: t("common.usuarioFallback"),         value: `@${perfil.username}` },
                  { label: t("register.labelEmail"),           value: perfil.email },
                  { label: t("perfil.miembroDesde"),   value: perfil.createdAt
                      ? new Date(perfil.createdAt).toLocaleDateString(lang)
                      : "—" },
                  { label: t("comun.modulosCompletados"), value: `${perfil.modulosCompletados.total} (${perfil.modulosCompletados.publicos} ${t("comun.publicos")} · ${perfil.modulosCompletados.privados} ${t("comun.privados")})` },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                    <p className="text-xs text-[var(--c-muted)]">{label}</p>
                    <p className="text-sm font-medium text-[var(--c-text)] text-right">{value}</p>
                  </div>
                ))}
                {perfil.warningCount > 0 && (
                  <div className="bg-[color-mix(in_srgb,var(--c-warning)_8%,transparent)] border border-[color-mix(in_srgb,var(--c-warning)_25%,transparent)] rounded-xl px-4 py-3">
                    <p className="text-xs font-medium text-[var(--c-warning)]">
                      {perfil.warningCount} {perfil.warningCount > 1 ? t("perfil.advertenciasRegistradas") : t("perfil.advertenciaRegistrada")}
                    </p>
                  </div>
                )}

                {/* Mi cuenta de alumno — espejo opt-in (solo PARENT) */}
                {perfil.role === "PARENT" && !esAppSinConexion && (
                  <MiCuentaAlumnoCard
                    tieneEspejo={perfil.cuentaVinculada?.tipoDestino === "ALUMNO"}
                  />
                )}

                {/* FASE 4 — Mi cuenta de alumno (staff): crear o vincular una
                    existente. Resuelve el caso del staff sin espejo, que al
                    "Ver como alumno" caía a /login. */}
                {(perfil.role === "TEACHER" || perfil.role === "DIRECTIVO" || perfil.role === "ADMIN") && !esAppSinConexion && (
                  <MiCuentaAlumnoStaffCard
                    tieneEspejo={perfil.cuentaVinculada?.tipoDestino === "ALUMNO"}
                  />
                )}

                {/* K8 — el rol de padre/madre ya no se autoasigna: lo da la escuela (alta o código de invitación). */}

                {/* Hijos vinculados (solo PARENT) */}
                {perfil.role === "PARENT" && (
                  <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4">
                    <p className="text-sm font-medium text-[var(--c-text)] mb-3">{t("perfil.hijosVinculados")}</p>
                    {perfil.hijos.length === 0 ? (
                      <p className="text-xs text-[var(--c-muted)]">
                        {t("perfil.noTenesHijosVinculados")}{" "}
                        <a href="/hijos/agregar" className="text-[var(--c-primary)] underline">{t("perfil.agregarUnHijo")}</a>
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {perfil.hijos.map((h) => (
                          <div key={h.id} className="flex items-center justify-between rounded-xl border border-[var(--c-border)] px-4 py-3">
                            <div>
                              <p className="text-sm font-semibold text-[var(--c-text)]">{h.nombre}</p>
                              <p className="text-xs text-[var(--c-muted)]">@{h.usuario}</p>
                            </div>
                            <a
                              href="/hijos"
                              className="rounded-lg border border-[var(--c-border)] px-3 py-1 text-xs font-semibold text-[var(--c-text)] hover:bg-[var(--c-bg)] transition-colors"
                            >{t("perfil.verProgreso")}</a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {esAppSinConexion && (
                  // L8 — solo en la app sin conexión. Solo en castellano, como el resto de sus pantallas propias.
                  <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-[var(--c-text)]">Contenido sin conexión</p>
                      <p className="text-xs text-[var(--c-muted)]">Materias, diccionarios y módulos de tu escuela en este dispositivo.</p>
                    </div>
                    <a href="/sin-conexion" onClick={(e) => { e.preventDefault(); navigate("/sin-conexion"); }}
                      className="rounded-lg border border-[var(--c-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--c-text)] hover:bg-[var(--c-hover)]">
                      Administrar
                    </a>
                  </div>
                )}

                {esAppSinConexion && <SincronizacionCard />}

                {/* L8 — en la app, los dos pasos y la baja de la cuenta necesitan el servidor: se hacen desde la web. */}
                {esAppSinConexion ? (
                  <DatosDispositivoCard tipo={perfil.id.startsWith("local-") ? "local" : "plataforma"} />
                ) : (
                  <>
                    <DosPasosCard recomendado={perfil.role === "ADMIN" || perfil.role === "DIRECTIVO"} />
                    <PrivacidadCard />
                  </>
                )}
              </div>
            )}

            {/* ── TAB: PROGRESO ── */}
            {activeTab === "progreso" && (
              <div className="space-y-3">
                {progresoStatus === "loading" && (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-14 rounded-xl bg-[var(--c-surface)] border border-[var(--c-border)] animate-pulse" />
                    ))}
                  </div>
                )}
                {progresoStatus === "ready" && fortalezas.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[var(--c-border)] p-10 text-center">
                    <p className="text-sm text-[var(--c-muted)]">{t("perfil.sinDatosDeProgresoPor")}</p>
                  </div>
                )}
                {fortalezas.map((f) => (
                  <div key={f.materia} className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-[var(--c-text)]">{f.materia === MATERIA_FALLBACK ? t("comun.sinMateria") : f.materia}</p>
                      <span className="text-xs font-semibold text-[var(--c-primary)]">{f.porcentaje}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--c-border)] rounded-full">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${f.porcentaje}%`,
                          background: f.porcentaje === 100 ? "var(--c-success)" : "var(--c-primary)",
                        }}
                      />
                    </div>
                    <p className="text-xs text-[var(--c-muted)] mt-1.5">
                      {interpolar(t(f.total === 1 ? "perfil.nDeTotalModulo" : "perfil.nDeTotalModulos"), { n: f.completados, total: f.total })}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* ── TAB: LOGROS ── */}
            {activeTab === "logros" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {logros.length === 0 && (
                  <div className="col-span-2 rounded-xl border border-dashed border-[var(--c-border)] p-10 text-center">
                    <p className="text-sm text-[var(--c-muted)]">{t("perfil.sinLogrosDisponiblesTodavia")}</p>
                  </div>
                )}
                {logros.map((logro) =>
                  logro.kind === "binario" ? (
                    <LogroCard
                      key={logro.id}
                      kind="binario"
                      icono={logro.icono}
                      label={logro.label}
                      descripcion={logro.descripcion}
                      obtenido={logro.obtenido}
                      estadoLabel={logro.obtenido ? t("perfil.logros.completado") : t("perfil.noObtenido")}
                    />
                  ) : (
                    <LogroCard
                      key={logro.id}
                      kind="tier"
                      icono={logro.icono}
                      label={logro.label}
                      descripcion={logro.descripcion}
                      porcentaje={logro.porcentaje}
                      tierLabel={tierLabelFor(logro.porcentaje, t)}
                    />
                  )
                )}
              </div>
            )}

            {/* ── TAB: APARIENCIA ── */}
            {activeTab === "apariencia" && (
              <div className="space-y-6">
                {availableThemes.length > 1 && (
                  <div className="space-y-3">
                    <p className="text-sm text-[var(--c-muted)]">{t("perfil.elegiElTemaVisualDe")}</p>
                    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                      {THEME_OPTIONS.filter((opt) => availableThemes.some((th) => th.id === opt.id)).map((opt) => {
                        const owned = isThemeOwned(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            data-theme={opt.id}
                            // FIX-TEMAS-SIN-COMPRAR — antes este selector no
                            // chequeaba si el tema estaba comprado; ahora
                            // setTheme() ya lo bloquea del lado del context,
                            // acá sólo reflejamos el estado (deshabilitado +
                            // link a la tienda) para que no sea un click
                            // silencioso que no hace nada.
                            onClick={() => owned && setTheme(opt.id)}
                            disabled={!owned}
                            title={owned ? undefined : t("perfil.comprarEnLaTienda")}
                            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                              !owned
                                ? "border-[var(--c-border)] bg-[var(--c-surface)] opacity-50 cursor-not-allowed"
                                : theme === opt.id
                                ? "border-[var(--c-primary)] bg-[color-mix(in_srgb,var(--c-primary)_8%,transparent)] ring-1 ring-[var(--c-primary)]"
                                : "border-[var(--c-border)] bg-[var(--c-surface)] hover:border-[var(--c-primary)]"
                            }`}
                          >
                            <span
                              className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                              style={{ backgroundColor: "var(--c-primary)" }}
                            />
                            {/* FIX-TEMA-CIRCULOS — mismo catálogo tema.<id>
                                que StaffSidebar.tsx, en vez del nombre
                                crudo de THEME_OPTIONS. */}
                            <span className="text-sm font-medium text-[var(--c-text)]">{t(`tema.${opt.id}`)}</span>
                            {!owned ? (
                              <span className="ml-auto text-xs font-semibold text-[var(--c-muted)]">🔒 {opt.price}</span>
                            ) : theme === opt.id && (
                              <span className="ml-auto text-xs font-semibold text-[var(--c-primary)]">{t("perfil.activo")}</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/tienda-temas')}
                      className="text-xs font-medium text-[var(--c-primary)] hover:underline"
                    >{t("perfil.irALaTiendaDeTemas")}</button>
                  </div>
                )}

                {/* PLAN-T — selector de idioma de interfaz, persistido en
                    localStorage (mismo patrón que ThemeContext). Cambia sin
                    recargar: todo componente que usa useI18n() re-renderiza. */}
                <div className="space-y-3">
                  <p className="text-sm text-[var(--c-muted)]">
                    {t("perfil.idiomaDescripcion")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {availableLanguages.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setLang(opt.id)}
                        data-testid={`idioma-${opt.id}`}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                          lang === opt.id
                            ? "border-[var(--c-primary)] bg-[color-mix(in_srgb,var(--c-primary)_8%,transparent)] ring-1 ring-[var(--c-primary)]"
                            : "border-[var(--c-border)] bg-[var(--c-surface)] hover:border-[var(--c-primary)]"
                        }`}
                      >
                        <span className="text-sm font-medium text-[var(--c-text)]">{opt.name}</span>
                        {lang === opt.id && (
                          <span className="ml-auto text-xs font-semibold text-[var(--c-primary)]">{t("perfil.activo")}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

// FASE 5 — espejo opt-in del padre. El padre NO recibe su cuenta de
// alumno en el registro: la crea acá on-demand si quiere estudiar.
// Una vez creada, "Entrar como alumno" dispara el switch (mismo
// mecanismo que el staff) y aterriza en el panel de alumno.
/** B13 — verificación en dos pasos (TOTP). Recomendada para administradores y directivos. */
function DosPasosCard({ recomendado }: { recomendado: boolean }) {
  const { t } = useI18n();
  const [activo, setActivo] = useState<boolean | null>(null);
  const [config, setConfig] = useState<{ secreto: string; qr: string } | null>(null);
  const [codigo, setCodigo] = useState("");
  const [password, setPassword] = useState("");
  const [recuperacion, setRecuperacion] = useState<string[] | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    apiGet<{ activo: boolean }>("/api/auth/2fa").then((r) => setActivo(r.activo)).catch(() => setActivo(null));
  }, []);

  const configurar = async () => {
    setMsg(null);
    try {
      const r = await apiPost<{ secreto: string; url: string }>("/api/auth/2fa/configurar", {});
      const QRCode = await import("qrcode");
      setConfig({ secreto: r.secreto, qr: await QRCode.toDataURL(r.url, { margin: 1, width: 180 }) });
    } catch (err) {
      setMsg(err instanceof Error ? err.message : t("perfil.dosPasosError"));
    }
  };
  const activar = async () => {
    setMsg(null);
    try {
      const r = await apiPost<{ codigosRecuperacion: string[] }>("/api/auth/2fa/activar", { codigo });
      setRecuperacion(r.codigosRecuperacion);
      setActivo(true);
      setConfig(null);
      setCodigo("");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : t("perfil.dosPasosError"));
    }
  };
  const desactivar = async () => {
    setMsg(null);
    try {
      await apiPost("/api/auth/2fa/desactivar", { password, codigo });
      setActivo(false);
      setPassword("");
      setCodigo("");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : t("perfil.dosPasosError"));
    }
  };

  if (activo === null) return null;
  const campo = "w-full rounded-lg border border-[var(--c-border)] bg-[var(--c-bg)] px-3 py-1.5 text-sm text-[var(--c-text)]";
  return (
    <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4 space-y-3">
      <p className="text-sm font-medium text-[var(--c-text)]">
        {t("perfil.dosPasosTitulo")} · {activo ? t("perfil.dosPasosActiva") : t("perfil.dosPasosInactiva")}
      </p>
      <p className="text-xs text-[var(--c-muted)]">
        {t("perfil.dosPasosAyuda")}{!activo && recomendado ? ` ${t("perfil.dosPasosRecomendada")}` : ""}
      </p>
      {recuperacion && (
        <div className="rounded-lg border border-[var(--c-warning)] p-3 text-xs text-[var(--c-text)]">
          <p className="mb-2 font-semibold">{t("perfil.dosPasosCodigosTitulo")}</p>
          <p className="font-mono">{recuperacion.join("  ")}</p>
        </div>
      )}
      {!activo && !config && (
        <button type="button" onClick={() => void configurar()}
          className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)]">{t("perfil.dosPasosConfigurar")}</button>
      )}
      {!activo && config && (
        <div className="space-y-2">
          <p className="text-xs text-[var(--c-text)]">{t("perfil.dosPasosEscanear")}</p>
          <img src={config.qr} alt={t("perfil.dosPasosQrAlt")} width={180} height={180} className="rounded bg-white p-1" />
          <p className="text-xs text-[var(--c-muted)]">{t("perfil.dosPasosClaveManual")} <span className="font-mono text-[var(--c-text)]">{config.secreto}</span></p>
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} inputMode="numeric" placeholder="123456" className={campo} />
          <button type="button" onClick={() => void activar()} disabled={!codigo.trim()}
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] disabled:opacity-50">{t("perfil.dosPasosActivar")}</button>
        </div>
      )}
      {activo && (
        <div className="space-y-2">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t("auth.contrasena")} className={campo} />
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder={t("perfil.dosPasosCodigoORecuperacion")} className={campo} />
          <button type="button" onClick={() => void desactivar()} disabled={!password || !codigo.trim()}
            className="rounded-lg border border-[var(--c-danger)] px-3 py-1.5 text-xs font-semibold text-[var(--c-danger)] disabled:opacity-50">{t("perfil.dosPasosDesactivar")}</button>
        </div>
      )}
      {msg && <p role="alert" className="text-xs text-[var(--c-danger)]">{msg}</p>}
    </div>
  );
}

/** L14 — derechos del titular: descargar los propios datos y dar de baja la cuenta. */
function PrivacidadCard() {
  const { t } = useI18n();
  const { logout } = useAuth();
  const [abierta, setAbierta] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [trabajando, setTrabajando] = useState(false);

  const descargar = async () => {
    setMsg(null);
    try {
      const datos = await apiGet<unknown>("/api/mis-datos");
      const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `virtualbook-mis-datos-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setMsg(t("perfil.privacidadErrorDescarga"));
    }
  };

  const darDeBaja = async () => {
    setTrabajando(true);
    setMsg(null);
    try {
      await apiPost("/api/mis-datos/baja", { password, confirmacion });
      logout();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : t("perfil.privacidadErrorBaja"));
    } finally {
      setTrabajando(false);
    }
  };

  return (
    <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4 space-y-3">
      <p className="text-sm font-medium text-[var(--c-text)]">{t("perfil.privacidadTitulo")}</p>
      <p className="text-xs text-[var(--c-muted)]">{t("perfil.privacidadAyuda")}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => void descargar()}
          className="rounded-lg border border-[var(--c-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--c-text)] hover:bg-[var(--c-hover)]">
          {t("perfil.privacidadDescargar")}
        </button>
        <button type="button" onClick={() => setAbierta((v) => !v)}
          className="rounded-lg border border-[var(--c-danger)] px-3 py-1.5 text-xs font-semibold text-[var(--c-danger)] hover:bg-[var(--c-danger-soft)]">
          {t("perfil.privacidadBaja")}
        </button>
      </div>
      {abierta && (
        <div className="space-y-2 rounded-lg border border-[var(--c-danger)] p-3">
          <p className="text-xs text-[var(--c-text)]">{t("perfil.privacidadBajaAviso")}</p>
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder={t("auth.contrasena")}
            className="w-full rounded-lg border border-[var(--c-border)] bg-[var(--c-bg)] px-3 py-1.5 text-sm text-[var(--c-text)]" />
          <input value={confirmacion} onChange={(e) => setConfirmacion(e.target.value)} placeholder="BAJA"
            className="w-full rounded-lg border border-[var(--c-border)] bg-[var(--c-bg)] px-3 py-1.5 text-sm text-[var(--c-text)]" />
          <button type="button" disabled={trabajando || !password || confirmacion.trim().toUpperCase() !== "BAJA"}
            onClick={() => void darDeBaja()}
            className="rounded-lg bg-[var(--c-danger)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] disabled:opacity-50">
            {t("perfil.privacidadConfirmarBaja")}
          </button>
        </div>
      )}
      {msg && <p role="alert" className="text-xs text-[var(--c-danger)]">{msg}</p>}
    </div>
  );
}

function MiCuentaAlumnoCard({ tieneEspejo }: { tieneEspejo: boolean }) {
  const { t } = useI18n();
  const { user, cambiarEscuela } = useAuth();
  const navigate = useNavigate();
  // Estado local: refleja si el espejo ya existe (al cargar o tras crearlo).
  const [existe, setExiste] = useState(tieneEspejo);
  const [creando, setCreando] = useState(false);
  const [entrando, setEntrando] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const handleCrear = async () => {
    setCreando(true);
    setMsg(null);
    try {
      const res = await crearCuentaAlumnoPadre();
      setExiste(true);
      setMsg({
        kind: "ok",
        text: res.created
          ? t("perfil.tuCuentaDeAlumnoEsta")
          : t("perfil.yaTeniasUnaCuentaDe"),
      });
    } catch (err) {
      setMsg({
        kind: "err",
        text: err instanceof Error ? err.message : t("perfil.noSePudoCrearLa"),
      });
    } finally {
      setCreando(false);
    }
  };

  const handleEntrar = async () => {
    setEntrando(true);
    setMsg(null);
    try {
      await cambiarEscuela(user?.schoolId ?? '', 'USER');
      const landing = '/alumno';
      navigate(landing);
    } catch (err) {
      setEntrando(false);
      setMsg({
        kind: "err",
        text: err instanceof Error ? err.message : t("perfil.noSePudoEntrarComo"),
      });
    }
  };

  return (
    <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4 space-y-2">
      <p className="text-sm font-medium text-[var(--c-text)]">{t("perfil.miCuentaDeAlumno")}</p>
      <p className="text-xs text-[var(--c-muted)]">{t("perfil.ademasDeMonitorearATus")}</p>
      <div className="pt-1">
        {existe ? (
          <button
            onClick={handleEntrar}
            disabled={entrando}
            data-testid="padre-entrar-como-alumno"
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {entrando ? t("perfil.entrando") : t("dropdown.entrarComoAlumno")}
          </button>
        ) : (
          <button
            onClick={handleCrear}
            disabled={creando}
            data-testid="padre-crear-cuenta-alumno"
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {creando ? t("comun.creando") : t("perfil.crearMiCuentaDeAlumno")}
          </button>
        )}
      </div>
      {msg && (
        <p className={`text-xs ${msg.kind === "ok" ? "text-[var(--c-success)]" : "text-[var(--c-danger)]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

// FASE 4 — cuenta de alumno para STAFF. Resuelve el caso del staff sin
// espejo (que al "Ver como alumno" caía a /login): puede crear su cuenta
// de alumno o vincular una cuenta USER existente. Una vez que existe,
// "Entrar como alumno" dispara el switch (mismo mecanismo que el padre).
function MiCuentaAlumnoStaffCard({ tieneEspejo }: { tieneEspejo: boolean }) {
  const { t } = useI18n();
  const { user, cambiarEscuela } = useAuth();
  const navigate = useNavigate();
  const [existe, setExiste] = useState(tieneEspejo);
  const [busy, setBusy] = useState<null | "crear" | "vincular" | "entrar">(null);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const handleCrear = async () => {
    setBusy("crear");
    setMsg(null);
    try {
      const res = await crearCuentaAlumnoStaff();
      setExiste(true);
      setMsg({
        kind: "ok",
        text: res.created
          ? t("perfil.tuCuentaDeAlumnoEsta")
          : t("perfil.yaTeniasUnaCuentaDe"),
      });
    } catch (err) {
      setMsg({ kind: "err", text: err instanceof Error ? err.message : t("perfil.noSePudoCrearLa") });
    } finally {
      setBusy(null);
    }
  };


  const handleEntrar = async () => {
    setBusy("entrar");
    setMsg(null);
    try {
      await cambiarEscuela(user?.schoolId ?? '', 'USER');
      const landing = '/alumno';
      navigate(landing);
    } catch (err) {
      setBusy(null);
      setMsg({ kind: "err", text: err instanceof Error ? err.message : t("perfil.noSePudoEntrarComo") });
    }
  };

  return (
    <div className="bg-[var(--c-surface)] border border-[var(--c-border)] rounded-xl p-4 space-y-2">
      <p className="text-sm font-medium text-[var(--c-text)]">{t("perfil.miCuentaDeAlumno")}</p>
      <p className="text-xs text-[var(--c-muted)]">{t("perfil.teDejaPrevisualizarLaExperiencia")}</p>
      {existe ? (
        <div className="pt-1">
          <button
            onClick={handleEntrar}
            disabled={busy === "entrar"}
            data-testid="staff-entrar-como-alumno"
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {busy === "entrar" ? t("perfil.entrando") : t("dropdown.entrarComoAlumno")}
          </button>
        </div>
      ) : (
        <div className="space-y-2 pt-1">
          <button
            onClick={handleCrear}
            disabled={busy === "crear"}
            data-testid="staff-crear-cuenta-alumno"
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {busy === "crear" ? t("comun.creando") : t("perfil.crearMiCuentaDeAlumno")}
          </button>
        </div>
      )}
      {msg && (
        <p className={`text-xs ${msg.kind === "ok" ? "text-[var(--c-success)]" : "text-[var(--c-danger)]"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

// FIX-TEST4-ROLE-02 — banner que permite a un USER adulto
// solicitar un cambio de rol. El back valida la edad y la
// idempotencia (no duplica solicitudes pendientes).
function RoleSolicitudBanner({ currentRole }: { currentRole: string }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [targetRole, setTargetRole] = useState<"TEACHER" | "PARENT" | "DIRECTIVO" | "ADMIN">("TEACHER");
  const [motivo, setMotivo] = useState("");
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Solo USER puede pedir (los demás roles no necesitan pedir).
  if (currentRole !== "USER") return null;

  const handleSubmit = async () => {
    setSending(true);
    setMsg(null);
    try {
      const res = await solicitarCambioRol({ targetRole, motivo });
      setMsg({
        kind: "ok",
        text: res.alreadyPending
          ? t("perfil.yaTenesUnaSolicitudPendiente")
          : t("perfil.solicitudEnviadaElAdminLa")
      });
      setOpen(false);
      setMotivo("");
    } catch (err) {
      setMsg({
        kind: "err",
        text: err instanceof Error ? err.message : t("perfil.noSePudoEnviarLa")
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-xl border-2 border-[var(--c-primary)] bg-[color-mix(in_srgb,var(--c-primary)_5%,transparent)] p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--c-text)]">{t("perfil.queresCambiarTuRol")}</p>
          <p className="text-xs text-[var(--c-muted)] mt-1">{t("perfil.siTenesMasDe18")}</p>
        </div>
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 transition-opacity shrink-0"
            data-testid="perfil-solicitar-rol"
          >{t("perfil.solicitar")}</button>
        )}
      </div>

      {open && (
        <div className="space-y-2">
          <label className="grid gap-1 text-xs font-medium text-[var(--c-text)]">{t("perfil.rolDeseado")}<select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value as "TEACHER" | "PARENT" | "DIRECTIVO" | "ADMIN")}
              className="rounded-lg border border-[var(--c-border)] bg-[var(--c-surface)] text-[var(--c-text)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--c-primary)]"
            >
              <option value="TEACHER">{t("perfil.docente")}</option>
              <option value="PARENT">{t("register.rolPadre")}</option>
              <option value="DIRECTIVO">{t("perfil.directivoDeEscuela")}</option>
              <option value="ADMIN">{t("perfil.administrador")}</option>
            </select>
          </label>
          <label className="grid gap-1 text-xs font-medium text-[var(--c-text)]">{t("perfil.motivoOpcional")}<textarea
              rows={2}
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder={t("perfil.contaleAlAdminPorQue")}
              className="rounded-lg border border-[var(--c-border)] bg-[var(--c-surface)] text-[var(--c-text)] placeholder:text-[var(--c-muted)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--c-primary)]"
            />
          </label>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => { setOpen(false); setMsg(null); }}
              disabled={sending}
              className="rounded-lg border border-[var(--c-border)] px-3 py-1.5 text-xs font-medium text-[var(--c-text)] hover:bg-[var(--c-bg)] disabled:opacity-50 transition-colors"
            >{t("comun.cancelar")}</button>
            <button
              onClick={handleSubmit}
              disabled={sending}
              className="rounded-lg bg-[var(--c-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--c-on-primary)] hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {sending ? t("quizAttempt.enviando") : t("perfil.enviarSolicitud")}
            </button>
          </div>
        </div>
      )}

      {msg && (
        <p
          className={`text-xs ${
            msg.kind === "ok" ? "text-[var(--c-success)]" : "text-[var(--c-danger)]"
          }`}
        >
          {msg.text}
        </p>
      )}
    </div>
  );
}
