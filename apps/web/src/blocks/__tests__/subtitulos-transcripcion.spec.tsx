/**
 * Accesibilidad de audio y video: subtítulos WebVTT en los videos subidos y transcripción en los audios.
 */
import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { srtAVtt } from "../editors/SubtitulosUploader"
import { VideoBlockRenderer } from "../renderers/VideoBlockRenderer"
import { AudioBlockRenderer } from "../renderers/AudioBlockRenderer"

describe("srtAVtt", () => {
  it("convierte SubRip a WebVTT", () => {
    const srt = "1\r\n00:00:01,500 --> 00:00:03,000\r\nHola\r\n"
    expect(srtAVtt(srt)).toBe("WEBVTT\n\n1\n00:00:01.500 --> 00:00:03.000\nHola\n")
  })
  it("deja igual un WebVTT (sin BOM)", () => {
    expect(srtAVtt("﻿WEBVTT\n\n00:00.000 --> 00:01.000\nHola")).toBe("WEBVTT\n\n00:00.000 --> 00:01.000\nHola")
  })
})

describe("reproductores", () => {
  it("el video subido muestra la pista de subtítulos", () => {
    const { container } = render(
      <VideoBlockRenderer block={{ id: "v", type: "video", url: "/api/media/a.mp4", alt: "Clase", provider: "file", subtitulos: "/api/media/b.vtt" }} />,
    )
    const pista = container.querySelector("track")
    expect(pista?.getAttribute("kind")).toBe("captions")
    expect(pista?.getAttribute("src")).toBe("/api/media/b.vtt")
  })
  it("sin subtítulos no hay pista", () => {
    const { container } = render(<VideoBlockRenderer block={{ id: "v", type: "video", url: "/api/media/a.mp4", alt: "Clase", provider: "file" }} />)
    expect(container.querySelector("track")).toBeNull()
  })
  it("el audio muestra la transcripción", () => {
    render(<AudioBlockRenderer block={{ id: "a", type: "audio", url: "/api/media/a.mp3", alt: "Saludo", transcripcion: "Hola a todos" }} />)
    expect(screen.getByText("Transcripción")).toBeTruthy()
    expect(screen.getByText("Hola a todos")).toBeTruthy()
  })
})
