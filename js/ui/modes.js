"use strict";

/* ---------- Modos ---------- */
const tabs = document.querySelectorAll(".mode-tab");
function setMode(mode) {
  state.mode = mode;
  tabs.forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  el.scientific.hidden = mode !== "scientific";
  el.angleControl.hidden = mode !== "scientific";
  el.panelCalc.hidden = mode === "tools";
  el.panelTools.hidden = mode !== "tools";
  $(".lcd").hidden = mode === "tools";
  render();
}
tabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
el.angleMode.value = readSetting(STORAGE.angle, "DEG");
el.angleMode.addEventListener("change", () => { writeSetting(STORAGE.angle, el.angleMode.value); render(); });

$(".mode-tabs").addEventListener("keydown", (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  const list = [...tabs];
  const next = list[(list.indexOf(event.target) + step + list.length) % list.length];
  next.focus();
  setMode(next.dataset.mode);
});
