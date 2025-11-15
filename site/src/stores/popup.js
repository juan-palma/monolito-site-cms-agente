// src/stores/popup.js
import { writable } from "svelte/store";

export const initialPopupState = { open: false, className:"", title: "", content: "", call:"" };

export const popup = writable(initialPopupState);

export function openPopup({ className = "", title = "", content = "", call = "" } = {}) {
  popup.set({ open: true, className, title, content, call });
}

export function closePopup() {
  popup.set(initialPopupState);
}

export function requestClosePopup() {
  // marca el estado como cerrado; el componente se encargará de la animación y limpieza final.
  popup.update(s => ({ ...s, open: false }));
}
