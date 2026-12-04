import { useEffect } from "react";

/**
 * Cierra un diálogo con la tecla Escape mientras está abierto. Las ventanas propias de cada página solo se
 * cerraban con un clic en el fondo, que no se puede hacer con teclado ni con lector de pantalla.
 */
export function useCerrarConEscape(abierto: boolean, cerrar: () => void) {
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
    };
    document.addEventListener("keydown", alPresionar);
    return () => document.removeEventListener("keydown", alPresionar);
  }, [abierto, cerrar]);
}
