"use strict";

/* ---------- Teclado na tela ---------- */
const ACTIONS = {
  clear: clearAll, backspace, sign: toggleSign, equals: calculate, second: toggleSecond, reciprocal: reciprocal,
  mc: () => { state.memory = null; render(); showToast("Memória limpa."); },
  mr: memoryRecall, mplus: () => memoryAdd(1), mminus: () => memoryAdd(-1),
};
function pressKey(button) {
  const { action, value } = button.dataset;
  if (action) ACTIONS[action]?.();
  else if (value) addValue(value);
}
[el.keypad, el.scientific, el.memory].forEach((group) =>
  group.addEventListener("click", (event) => { const button = event.target.closest("button"); if (button) pressKey(button); })
);

const SCIENTIFIC_KEYS = [
  { label: "2nd", action: "second" }, { label: "(", value: "(" }, { label: ")", value: ")" }, { label: "π", value: "pi" }, { label: "e", value: "e" },
  { label: "sin", value: "sin(", alt: { label: "asin", value: "asin(" } },
  { label: "cos", value: "cos(", alt: { label: "acos", value: "acos(" } },
  { label: "tan", value: "tan(", alt: { label: "atan", value: "atan(" } },
  { label: "ln", value: "ln(", alt: { label: "eˣ", value: "exp(" } },
  { label: "log", value: "log(", alt: { label: "10ˣ", value: "10^(" } },
  { label: "√", value: "sqrt(", alt: { label: "∛", value: "cbrt(" } },
  { label: "x²", value: "^2", alt: { label: "x³", value: "^3" } },
  { label: "xʸ", value: "^" }, { label: "x!", value: "!" },
  { label: "1/x", action: "reciprocal", alt: { label: "|x|", value: "abs(" } },
];
const scientificButtons = SCIENTIFIC_KEYS.map((key) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "key science";
  button.textContent = key.label;
  if (key.action) { button.dataset.action = key.action; button.setAttribute("aria-pressed", "false"); }
  else button.dataset.value = key.value;
  el.scientific.append(button);
  return { key, button };
});
function toggleSecond() {
  state.second = !state.second;
  scientificButtons.forEach(({ key, button }) => {
    if (key.action) {
      if (key.alt) {
        button.textContent = (state.second ? key.alt : key).label;
        if (state.second) {
          delete button.dataset.action;
          button.dataset.value = key.alt.value;
        } else {
          button.dataset.action = key.action;
          delete button.dataset.value;
        }
      } else button.setAttribute("aria-pressed", String(state.second));
    } else if (key.alt) {
      const shown = state.second ? key.alt : key;
      button.textContent = shown.label;
      button.dataset.value = shown.value;
    }
  });
  render();
}

/* ---------- Teclado do computador ---------- */
const KEY_VALUES = { "+": "+", "-": "−", "*": "×", "/": "÷", "%": "%", "^": "^", "!": "!", "(": "(", ")": ")", ".": ".", ",": ".", p: "pi", e: "e", s: "sin(", c: "cos(", t: "tan(", l: "ln(", r: "sqrt(" };
document.addEventListener("keydown", (event) => {
  if ($("#menu").matches(":modal") || state.mode === "tools" || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest("input, select, textarea")) return;
  const { key } = event;
  if (key === "Enter" && event.target.closest("button, a")) return; // Enter aciona o item focado
  if (/^\d$/.test(key)) addValue(key);
  else if (KEY_VALUES[key] && (state.mode === "scientific" || !/^[a-z]$/.test(key))) { event.preventDefault(); addValue(KEY_VALUES[key]); }
  else if (key === "Enter" || key === "=") { event.preventDefault(); calculate(); }
  else if (key === "Backspace") backspace();
  else if (key === "Escape") clearAll();
});
