"use strict";

/* ---------- Início ---------- */
state.history = loadHistory();
applyTheme(readSetting(STORAGE.theme, matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
applySkin(readSetting(STORAGE.skin, "orange"));
renderTool();
renderHistory();
setMode("basic");

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
