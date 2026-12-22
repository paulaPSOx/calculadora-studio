"use strict";

/* ---------- Edição da expressão ---------- */
function clearAll() { Object.assign(state, { expression: "", resultShown: false, lastResult: null, signed: false }); render(); }

function backspace() {
  if (state.resultShown) return clearAll();
  state.expression = state.expression.replace(/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|sqrt\(|cbrt\(|ln\(|log\(|abs\(|exp\(|pi|.)$/, "");
  render();
}

function addValue(value) {
  const isOperator = BINARY.includes(value) || value[0] === "^";
  const isPostfix = value === "%" || value === "!";
  // Número negativo vindo de um resultado ou do ±: potência e fatorial valem para ele inteiro
  const negativeAsValue = state.resultShown || state.signed;
  if (state.resultShown) {
    if (!isOperator && !isPostfix) clearAll();
    state.resultShown = false;
  }
  if (!state.expression) state.signed = false;
  if (negativeAsValue && (value[0] === "^" || value === "!")) state.expression = CalcEngine.wrapNegative(state.expression);
  const exp = state.expression;

  if (value === ")" && (/\($/.test(exp) || exp.split("(").length <= exp.split(")").length)) return;
  if (/^\d$/.test(value)) {
    const current = exp.match(/[\d.]*$/)[0];
    if (current.replace(".", "").length >= 15) return showToast("Limite de 15 dígitos por número.");
    if (current === "0") state.expression = exp.slice(0, -1);
  }
  if (value === ".") {
    const current = exp.match(/[\d.]*$/)[0];
    if (current.includes(".")) return;
    if (!current) state.expression += "0";
  }
  if (isPostfix) {
    if (!/[\d)]$|pi$|e$|%$|!$/.test(exp)) return;
  } else if (BINARY.includes(value)) {
    if (!exp && value !== "−") return;
    if (exp === "-" || (/\($/.test(exp) && value !== "−")) return;
    if (/[+\-*/^.]$/.test(exp)) state.expression = exp.slice(0, -1);
    value = INTERNAL[value] || value;
  } else if (/^\d./.test(value) && /[\d.)]$/.test(exp)) {
    value = `*${value}`; // 10^( depois de um número
  }
  state.expression += value;
  render();
}

function toggleSign() {
  const next = CalcEngine.toggleSign(state.expression);
  if (next.startsWith("-")) state.signed = true;
  state.expression = next;
  state.resultShown = false;
  render();
}

/* ---------- Cálculo e memória ---------- */
const evaluateExpression = (expression) => CalcEngine.evaluate(CalcEngine.autoClose(expression), { angle: el.angleMode.value });

function calculate() {
  // Em uma calculadora convencional, "=" repetido mantém o resultado atual.
  // Uma nova operação só começa quando o usuário informa outro número ou operador.
  if (state.resultShown) return;
  if (!state.expression || /[+\-*/^.]$/.test(state.expression)) return showToast("Complete a operação antes de calcular.");
  try {
    const closed = CalcEngine.autoClose(state.expression);
    const result = CalcEngine.format(evaluateExpression(closed));
    const item = { id: Date.now() + Math.random(), expression: closed, result, time: new Date().toISOString() };
    state.history = [item, ...state.history].slice(0, MAX_HISTORY);
    saveHistory();
    Object.assign(state, { lastResult: item, expression: result, resultShown: true });
    render();
    renderHistory();
  } catch (error) { showToast(error.message || "Não foi possível calcular."); }
}

function currentValue() {
  try { return state.resultShown && state.lastResult ? Number(state.lastResult.result) : evaluateExpression(state.expression); }
  catch (error) { showToast(error.message || "Calcule antes de usar a memória."); return null; }
}

function reciprocal() {
  const value = currentValue();
  if (value === null) return;
  if (value === 0) return showToast("Não é possível dividir por zero.");
  state.expression = CalcEngine.format(1 / value);
  state.resultShown = true;
  state.lastResult = { expression: `1 / (${CalcEngine.format(value)})`, result: state.expression };
  render();
}

function memoryAdd(sign) {
  if (!state.expression) return showToast("Digite um valor antes de usar a memória.");
  const value = currentValue();
  if (value === null) return;
  state.memory = (state.memory ?? 0) + sign * value;
  render();
  showToast(`Memória: ${prettyResult(CalcEngine.format(state.memory))}`);
}
function memoryRecall() {
  if (state.memory === null) return showToast("A memória está vazia.");
  if (state.resultShown) clearAll();
  const text = CalcEngine.format(state.memory);
  const prefix = /[\d.)]$/.test(state.expression) ? "*" : "";
  state.expression += prefix + (state.memory < 0 ? `(${text})` : text);
  render();
}
