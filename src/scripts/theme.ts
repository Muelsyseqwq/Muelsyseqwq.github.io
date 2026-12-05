const THEME_KEY = "theme";
const LIGHT = "light";
const DARK = "dark";

function getPreferredTheme(): string {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === LIGHT || stored === DARK) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? DARK
    : LIGHT;
}

let themeValue: string =
  (window as unknown as { __theme?: { value: string } }).__theme?.value ??
  getPreferredTheme();

function reflect(): void {
  const root = document.firstElementChild;
  root?.setAttribute("data-theme", themeValue);
  root?.classList.toggle("dark", themeValue === DARK);
  document.querySelector("#theme-btn")?.setAttribute("aria-label", themeValue);

  const bg = window.getComputedStyle(document.body).backgroundColor;
  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", bg);
}

function persist(): void {
  localStorage.setItem(THEME_KEY, themeValue);
  const win = window as unknown as { __theme?: { value: string } };
  win.__theme = { value: themeValue };
  reflect();
}

reflect();

const globalWin = window as Window & { __themeEventsBound?: boolean };
if (!globalWin.__themeEventsBound) {
  globalWin.__themeEventsBound = true;

  document.addEventListener("click", event => {
    const target = event.target as Element | null;
    if (!target?.closest("#theme-btn")) return;
    const current =
      document.firstElementChild?.getAttribute("data-theme") ?? themeValue;
    themeValue = current === DARK ? LIGHT : DARK;
    persist();
  });

  document.addEventListener("astro:after-swap", () => {
    themeValue = getPreferredTheme();
    reflect();
  });

  document.addEventListener("astro:before-swap", event => {
    const color = document
      .querySelector("meta[name='theme-color']")
      ?.getAttribute("content");
    if (color) {
      (event as unknown as { newDocument: Document }).newDocument
        .querySelector("meta[name='theme-color']")
        ?.setAttribute("content", color);
    }
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", ({ matches }) => {
      themeValue = matches ? DARK : LIGHT;
      persist();
    });
}
