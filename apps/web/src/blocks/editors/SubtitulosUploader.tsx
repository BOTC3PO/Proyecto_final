/**
 * Subtítulos para un video subido: acepta WebVTT (.vtt) o SubRip (.srt), que se convierte a WebVTT antes de
 * subirlo (es el único formato que el navegador muestra con <track>).
 */
import { useId, useRef, useState } from "react"
import { uploadMedia } from "../../lib/mediaApi"

/** SubRip → WebVTT: cabecera y marcas de tiempo con punto en vez de coma. */
export function srtAVtt(texto: string): string {
  const limpio = texto.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n")
  if (limpio.startsWith("WEBVTT")) return limpio
  return "WEBVTT\n\n" + limpio.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2")
}

interface Props {
  url?: string
  onChange: (url: string | undefined) => void
}

export function SubtitulosUploader({ url, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const ayudaId = useId()
  const [subiendo, setSubiendo] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const alElegir = async (archivo: File | undefined) => {
    if (!archivo) return
    setError(null)
    setSubiendo(true)
    try {
      const texto = srtAVtt(await archivo.text())
      const { url: subida } = await uploadMedia(new Blob([texto], { type: "text/vtt" }), "subtitulos")
      onChange(subida)
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudieron subir los subtítulos")
    } finally {
      setSubiendo(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-1">
      <span className="block text-xs font-medium text-[var(--c-text)]">Subtítulos (opcional)</span>
      <input
        ref={inputRef}
        type="file"
        accept=".vtt,.srt,text/vtt"
        className="hidden"
        aria-describedby={ayudaId}
        onChange={(e) => alElegir(e.target.files?.[0])}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded-md border border-[var(--c-border)] bg-[var(--c-surface)] px-2.5 py-1 text-xs text-[var(--c-text)] hover:bg-[var(--c-bg)] disabled:opacity-50"
          onClick={() => inputRef.current?.click()}
          disabled={subiendo}
          aria-busy={subiendo}
        >
          {subiendo ? "Subiendo subtítulos…" : url ? "Reemplazar subtítulos" : "Subir subtítulos"}
        </button>
        {url && (
          <button
            type="button"
            className="text-xs text-[var(--c-danger)] underline"
            onClick={() => onChange(undefined)}
          >
            Quitar
          </button>
        )}
      </div>
      <p id={ayudaId} className="text-[11px] text-[var(--c-muted)]">
        Archivo .vtt o .srt. Se muestran en el reproductor para quien no puede escuchar el audio.
      </p>
      {error && (
        <p className="text-[11px] text-[var(--c-danger)]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
