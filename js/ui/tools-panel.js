"use strict";

/* ---------- Ferramentas de rotina ---------- */
const toolPicker = $("#tool-picker");
let currentTool = Tools.list[0].id;
const toolForm = $("#tool-form");
const toolResults = $("#tool-results");

function renderTool() {
  const tool = Tools.list.find((item) => item.id === currentTool);
  toolForm.replaceChildren();
  tool.fields.forEach((field) => {
    const label = document.createElement("label");
    label.className = "tool-field";
    label.append(field.label);
    const input = document.createElement(field.type === "select" ? "select" : "input");
    input.name = field.id;
    if (field.type === "select") {
      field.options.forEach(([value, text]) => input.add(new Option(text, value)));
      input.value = field.initial || field.options[0][0];
    } else Object.assign(input, { type: "number", step: field.step, inputMode: "decimal", min: field.min ?? "0" });
    input.addEventListener("input", () => {
      if (field.id === "from") syncUnits();
      showToolResults(tool);
    });
    label.append(input);
    toolForm.append(label);
  });
  if (tool.id === "units") syncUnits();
  showToolResults(tool);
}
function syncUnits() {
  const { from, to } = toolForm.elements;
  const options = Tools.sameKind(from.value);
  const previous = to.value;
  to.replaceChildren(...options.map(([value, text]) => new Option(text, value)));
  to.value = options.some(([value]) => value === previous) && previous !== from.value
    ? previous
    : options.find(([value]) => value !== from.value)[0];
}
function showToolResults(tool) {
  const values = {};
  let complete = true;
  tool.fields.forEach((field) => {
    const input = toolForm.elements[field.id];
    values[field.id] = field.type === "select" ? input.value : input.valueAsNumber;
    if (field.type !== "select" && !field.optional && Number.isNaN(values[field.id])) complete = false;
  });
  toolResults.replaceChildren();
  if (!complete) {
    toolResults.innerHTML = '<p class="hint">Preencha os campos para ver o resultado.</p>';
    return;
  }
  if (tool.id !== "units" && Object.values(values).some((value) => Number.isFinite(value) && value < 0)) {
    toolResults.innerHTML = '<p class="hint">Use valores iguais ou maiores que zero.</p>';
    return;
  }
  if (["simple", "compound"].includes(tool.id) && !Number.isInteger(values.months)) {
    toolResults.innerHTML = '<p class="hint">Informe a quantidade de meses como um número inteiro.</p>';
    return;
  }
  tool.compute(values).forEach(({ label, text }) => {
    const row = document.createElement("div");
    const dt = Object.assign(document.createElement("dt"), { textContent: label });
    const dd = Object.assign(document.createElement("dd"), { textContent: text });
    row.append(dt, dd);
    toolResults.append(row);
  });
}
Tools.list.forEach((tool) => {
  const chip = Object.assign(document.createElement("button"), { type: "button", className: "tool-chip", textContent: tool.name });
  chip.setAttribute("aria-pressed", String(tool.id === currentTool));
  chip.addEventListener("click", () => {
    currentTool = tool.id;
    [...toolPicker.children].forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
    renderTool();
  });
  toolPicker.append(chip);
});

toolForm.addEventListener("submit", (event) => event.preventDefault());
