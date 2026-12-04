import type { KeyboardEvent } from "react";

/**
 * Para un elemento que no es un botón pero se activa con clic (un bloque que se edita al tocarlo, una celda):
 * con `role="button"` y `tabIndex={0}`, este manejador hace que Enter y Espacio hagan lo mismo que el clic.
 */
export const activarConTeclado = (accion: () => void) => (e: KeyboardEvent) => {
  if (e.target !== e.currentTarget) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    accion();
  }
};

/** Solo para el fondo de un diálogo: cierra al hacer clic en el fondo, no en la ventana. */
export const cerrarSiEsElFondo = (cerrar: () => void) => (e: { target: unknown; currentTarget: unknown }) => {
  if (e.target === e.currentTarget) cerrar();
};
