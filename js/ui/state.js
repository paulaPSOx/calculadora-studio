"use strict";

/* Interface da Calculadora Studio. A matemática fica em engine.js e as ferramentas em tools.js. */

const $ = (selector) => document.querySelector(selector);
const el = {
  display: $("#display"), expression: $("#expression"), keypad: $("#keypad"), scientific: $("#scientific"),
  memory: $("#memory"), toast: $("#toast"), angleMode: $("#angle-mode"), angleControl: $("#angle-control"),
  flagMemory: $("#flag-memory"), flagSecond: $("#flag-second"), flagAngle: $("#flag-angle"),
  historyList: $("#history-list"), historyCount: $("#history-count"),
  panelCalc: $("#panel-calc"), panelTools: $("#panel-tools"),
};
const STORAGE = { history: "calculadoraStudio.history", theme: "calculadoraStudio.theme", skin: "calculadoraStudio.skin", angle: "calculadoraStudio.angle" };
const MAX_HISTORY = 30;
const SYMBOLS = { "*": "×", "/": "÷", "-": "−", pi: "π", "sqrt(": "√(", "cbrt(": "∛(" };
const INTERNAL = { "−": "-", "×": "*", "÷": "/" };
const BINARY = ["+", "−", "×", "÷", "^"];

const state = { expression: "", resultShown: false, lastResult: null, signed: false, memory: null, second: false, mode: "basic", history: [] };
let toastTimer;

/* ---------- Armazenamento ---------- */
const readSetting = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const writeSetting = (key, value) => { try { localStorage.setItem(key, value); return true; } catch { return false; } };

function loadHistory() {
  try {
    const saved = JSON.parse(readSetting(STORAGE.history, "[]"));
    return Array.isArray(saved) ? saved.slice(0, MAX_HISTORY) : [];
  } catch { return []; }
}
function saveHistory() {
  if (!writeSetting(STORAGE.history, JSON.stringify(state.history))) showToast("Não foi possível salvar o histórico neste navegador.");
}
function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2200);
}
