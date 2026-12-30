export const PALETTE_EVENT = "atelier:palette";
export const CREDITS_EVENT = "atelier:credits";

export function emit(name: string) {
  window.dispatchEvent(new CustomEvent(name));
}

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("atelier-theme", next);
  } catch {
    return;
  }
}
