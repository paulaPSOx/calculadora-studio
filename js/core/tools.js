/* Ferramentas da aba "Rotina": cada uma descreve seus campos e como calcular. */
(function (root) {
  "use strict";

  const fmt = (n, digits = 2) =>
    new Intl.NumberFormat("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
  const percent = (n) => `${fmt(n)}%`;

  const UNITS = {
    m: ["Metro (m)", "length", 1], km: ["Quilômetro (km)", "length", 1000], cm: ["Centímetro (cm)", "length", 0.01],
    mi: ["Milha (mi)", "length", 1609.344], ft: ["Pé (ft)", "length", 0.3048], in: ["Polegada (in)", "length", 0.0254],
    kg: ["Quilograma (kg)", "mass", 1], g: ["Grama (g)", "mass", 0.001], lb: ["Libra (lb)", "mass", 0.45359237],
    oz: ["Onça (oz)", "mass", 0.028349523125],
    c: ["Celsius (°C)", "temp"], f: ["Fahrenheit (°F)", "temp"], k: ["Kelvin (K)", "temp"],
  };

  function convert(value, from, to) {
    const [, kind] = UNITS[from];
    if (kind !== UNITS[to][1]) return null;
    if (kind !== "temp") return (value * UNITS[from][2]) / UNITS[to][2];
    const celsius = from === "c" ? value : from === "f" ? ((value - 32) * 5) / 9 : value - 273.15;
    return to === "c" ? celsius : to === "f" ? (celsius * 9) / 5 + 32 : celsius + 273.15;
  }

  const money = { id: "", type: "number", step: "0.01" };
  const list = [
    {
      id: "discount", name: "Desconto",
      fields: [{ ...money, id: "price", label: "Preço original" }, { ...money, id: "rate", label: "Desconto (%)" }],
      compute: ({ price, rate }) =>
        rate > 100
          ? [{ label: "Atenção", text: "O desconto não pode passar de 100%" }]
          : [
              { label: "Valor final", text: fmt(price * (1 - rate / 100)) },
              { label: "Você economiza", text: fmt((price * rate) / 100) },
            ],
    },
    {
      id: "increase", name: "Aumento",
      fields: [{ ...money, id: "price", label: "Valor atual" }, { ...money, id: "rate", label: "Aumento (%)" }],
      compute: ({ price, rate }) => [
        { label: "Novo valor", text: fmt(price * (1 + rate / 100)) },
        { label: "Diferença", text: fmt((price * rate) / 100) },
      ],
    },
    {
      id: "split", name: "Dividir conta",
      fields: [{ ...money, id: "total", label: "Total" }, { id: "people", type: "number", step: "1", min: "1", label: "Pessoas" }, { ...money, id: "tip", label: "Gorjeta % (opcional)", optional: true }],
      compute: ({ total, people, tip }) =>
        !Number.isInteger(people) || people < 1
          ? [{ label: "Atenção", text: "Informe ao menos 1 pessoa, sem decimais" }]
          : [{ label: "Cada pessoa paga", text: fmt((total * (1 + (tip || 0) / 100)) / people) }],
    },
    {
      id: "rule", name: "Regra de três",
      fields: [{ ...money, id: "a", label: "Se A" }, { ...money, id: "b", label: "vale B" }, { ...money, id: "c", label: "então C vale" }],
      compute: ({ a, b, c }) => [{ label: "Resultado", text: a ? fmt((b * c) / a) : "A não pode ser zero" }],
    },
    {
      id: "average", name: "Média",
      fields: [1, 2, 3, 4].map((n) => ({ ...money, id: `n${n}`, label: `Nota ${n}`, optional: n > 2 })),
      compute: (values) => {
        const grades = Object.values(values).filter((n) => !Number.isNaN(n));
        return [{ label: "Média", text: fmt(grades.reduce((sum, n) => sum + n, 0) / grades.length) }];
      },
    },
    {
      id: "margin", name: "Margem",
      fields: [{ ...money, id: "cost", label: "Custo" }, { ...money, id: "sale", label: "Preço de venda" }],
      compute: ({ cost, sale }) => [
        { label: "Lucro", text: fmt(sale - cost) },
        { label: "Margem sobre a venda", text: sale ? percent(((sale - cost) / sale) * 100) : "—" },
        { label: "Markup sobre o custo", text: cost ? percent(((sale - cost) / cost) * 100) : "—" },
      ],
    },
    {
      id: "simple", name: "Juros simples",
      fields: [{ ...money, id: "capital", label: "Capital" }, { ...money, id: "rate", label: "Taxa (% ao mês)" }, { id: "months", type: "number", step: "1", min: "0", label: "Meses" }],
      compute: ({ capital, rate, months }) => [
        { label: "Juros", text: fmt((capital * rate * months) / 100) },
        { label: "Montante", text: fmt(capital * (1 + (rate * months) / 100)) },
      ],
    },
    {
      id: "compound", name: "Juros compostos",
      fields: [{ ...money, id: "capital", label: "Capital" }, { ...money, id: "rate", label: "Taxa (% ao mês)" }, { id: "months", type: "number", step: "1", min: "0", label: "Meses" }],
      compute: ({ capital, rate, months }) => {
        const total = capital * Math.pow(1 + rate / 100, months);
        return [{ label: "Juros", text: fmt(total - capital) }, { label: "Montante", text: fmt(total) }];
      },
    },
    {
      id: "units", name: "Unidades",
      fields: [
        { id: "value", type: "number", step: "any", label: "Valor" },
        { id: "from", type: "select", label: "De", options: Object.entries(UNITS).map(([k, u]) => [k, u[0]]) },
        { id: "to", type: "select", label: "Para", options: Object.entries(UNITS).map(([k, u]) => [k, u[0]]), initial: "km" },
      ],
      compute: ({ value, from, to }) => {
        const result = convert(value, from, to);
        return [{ label: "Resultado", text: result === null ? "Escolha unidades do mesmo tipo" : fmt(result, 4).replace(/,?0+$/, "") }];
      },
    },
  ];

  const sameKind = (from) => Object.entries(UNITS).filter(([, u]) => u[1] === UNITS[from][1]).map(([k, u]) => [k, u[0]]);

  const api = { list, convert, fmt, sameKind };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Tools = api;
})(typeof window !== "undefined" ? window : globalThis);
