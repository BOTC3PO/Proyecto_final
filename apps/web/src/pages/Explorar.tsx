import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useI18n } from "../i18n/I18nContext";

export default function Explorar() {
  const { t } = useI18n();
  useDocumentMeta({
    title: t("explorar.explorarRutasDeAprendizajeVirtual"),
    description: t("explorar.descubreModulosRecomendadosProfesoresDestacados"),
  });
  return (
    <div className="page-main mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--c-hint)]">{t("nav.explorar")}</p>
        <h1 className="text-3xl font-bold text-[var(--c-text)] md:text-4xl">{t("explorar.descubreRutasDeAprendizajeDisenadas")}</h1>
        <p className="max-w-2xl text-base text-[var(--c-hint)]">{t("explorar.encuentraModulosRecomendadosProfesoresDestacados")}</p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: t("explorar.modulosRecomendados"),
            description:
              t("explorar.contenidoCuradoSegunTuNivel"),
          },
          {
            title: t("explorar.aprendizajeGuiado"),
            description:
              t("explorar.sigueRutasConObjetivosClaros"),
          },
          {
            title: t("explorar.comunidadActiva"),
            description:
              t("explorar.conectaConProfesoresYAlumnos"),
          },
        ].map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl bg-slate-900 p-6 text-white">
        <h2 className="text-xl font-semibold">{t("explorar.listoParaEmpezar")}</h2>
        <p className="mt-2 text-sm text-slate-200">{t("explorar.creaTuCuentaYDesbloquea")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">{t("explorar.crearCuenta")}</button>
          <button className="rounded-full border border-white/40 px-4 py-2 text-sm font-semibold">{t("explorar.verCatalogo")}</button>
        </div>
      </section>
    </div>
  );
}
