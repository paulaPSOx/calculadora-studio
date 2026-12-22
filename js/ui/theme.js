"use strict";

/* ---------- Tema e cor ---------- */
const root = document.documentElement;
const themeToggle = $("#theme-toggle");
const swatches = document.querySelectorAll(".swatch");

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#1b1a18" : "#e9e6df";
  syncFavicon();
  writeSetting(STORAGE.theme, theme);
}
function applySkin(skin) {
  root.dataset.skin = skin;
  swatches.forEach((swatch) => swatch.setAttribute("aria-pressed", String(swatch.dataset.skin === skin)));
  syncFavicon();
  writeSetting(STORAGE.skin, skin);
}
themeToggle.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
swatches.forEach((swatch) => swatch.addEventListener("click", () => applySkin(swatch.dataset.skin)));


/** O ícone da aba acompanha o logo do cabeçalho (cor e tema). */
function syncFavicon() {
  const logo = $(".logo");
  const copy = logo.cloneNode(true);
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  [...copy.children].forEach((shape, i) => shape.setAttribute("fill", getComputedStyle(logo.children[i]).fill));
  $('link[rel="icon"]').href = `data:image/svg+xml,${encodeURIComponent(copy.outerHTML)}`;
}
