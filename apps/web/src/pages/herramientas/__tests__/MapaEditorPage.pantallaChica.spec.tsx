/**
 * El editor de mapas no está pensado para teléfono: en pantallas angostas muestra un aviso en lugar del editor.
 */
import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("../../../domain/vblang/datasetApi", () => ({
  listDatasets: vi.fn().mockResolvedValue({ items: [] }),
  getDataset: vi.fn().mockResolvedValue({ id: "x", nombre: "x", columnas: [] }),
}));
vi.mock("../../../auth/use-auth", () => ({ useAuth: () => ({ user: null }) }));

import MapaEditorPage from "../MapaEditorPage";

const original = window.matchMedia;
const simularAncho = (angosto: boolean) => {
  window.matchMedia = ((q: string) => ({
    matches: angosto && q.includes("max-width"),
    media: q,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
};

afterEach(() => {
  cleanup();
  window.matchMedia = original;
});

describe("MapaEditorPage en pantallas chicas", () => {
  it("en un teléfono muestra el aviso y no el editor", () => {
    simularAncho(true);
    render(<MemoryRouter><MapaEditorPage /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: /pantalla más grande/i })).toBeTruthy();
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("en una pantalla grande muestra el editor", () => {
    simularAncho(false);
    render(<MemoryRouter><MapaEditorPage /></MemoryRouter>);
    expect(screen.queryByRole("heading", { name: /pantalla más grande/i })).toBeNull();
  });
});
