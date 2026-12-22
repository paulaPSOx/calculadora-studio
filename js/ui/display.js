"use strict";

/* ---------- Exibição ---------- */
function formatDisplay(expression) {
  // Agrupa milhares (1.250.000), usa vírgula decimal e troca * / - por × ÷ −.
  return expression.replace(/(\d+)(\.\d*)?|\D+/g, (match, integer, fraction) => {
    if (integer !== undefined) return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (fraction ? fraction.replace(".", ",") : "");
    return Object.entries(SYMBOLS).reduce((text, [from, to]) => text.replaceAll(from, to), match);
  });
}
const prettyResult = (value) => CalcEngine.pretty(value);

function fitDisplay() {
  el.display.style.fontSize = "";
  let size = parseFloat(getComputedStyle(el.display).fontSize);
  while (el.display.scrollWidth > el.display.clientWidth && size > 22) el.display.style.fontSize = `${--size}px`;
  el.display.scrollLeft = el.display.scrollWidth; // mostra o final da conta
}

function render() {
  el.display.textContent = formatDisplay(state.expression) || "0";
  fitDisplay();
  el.expression.textContent = state.resultShown && state.lastResult ? `${formatDisplay(state.lastResult.expression)} =` : "";
  el.flagMemory.hidden = state.memory === null;
  el.flagSecond.hidden = !state.second;
  el.flagAngle.hidden = state.mode !== "scientific";
  el.flagAngle.textContent = el.angleMode.value;
}
