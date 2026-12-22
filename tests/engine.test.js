const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluate, autoClose, format } = require("../js/core/engine.js");
const Tools = require("../js/core/tools.js");

const calc = (expr, angle = "DEG") => format(evaluate(expr, { angle }));

test("operações básicas e precedência", () => {
  assert.equal(calc("2+3*4"), "14");
  assert.equal(calc("(2+3)*4"), "20");
  assert.equal(calc("0.1+0.2"), "0.3");
  assert.equal(calc("-2^2"), "-4");
  assert.equal(calc("2^-1"), "0.5");
});

test("multiplicação implícita", () => {
  assert.equal(calc("2(3+4)"), "14");
  assert.equal(calc("(1+2)(3+4)"), "21");
  assert.equal(calc("2pi"), "6.28318530718");
  assert.equal(calc("3sin(30)"), "1.5");
  assert.equal(calc("esin(0)"), "0");
});

test("porcentagem como em calculadora de bolso", () => {
  assert.equal(calc("200+10%"), "220");
  assert.equal(calc("200-10%"), "180");
  assert.equal(calc("50%"), "0.5");
  assert.equal(calc("200*10%"), "20");
  assert.equal(calc("100+10%+10%"), "121");
});

test("funções científicas em graus e radianos", () => {
  assert.equal(calc("sin(90)"), "1");
  assert.equal(calc("sin(180)"), "0");
  assert.equal(calc("cos(60)"), "0.5");
  assert.equal(calc("asin(1)"), "90");
  assert.equal(calc("sin(pi/2)", "RAD"), "1");
  assert.equal(calc("sqrt(16)+cbrt(27)"), "7");
  assert.equal(calc("log(1000)"), "3");
  assert.equal(calc("ln(e)"), "1");
  assert.equal(calc("5!"), "120");
  assert.equal(calc("4^(-1)"), "0.25");
});

test("erros claros", () => {
  assert.throws(() => calc("1/0"), /dividir por zero/);
  assert.throws(() => calc("tan(90)"), /Tangente indefinida/);
  assert.throws(() => calc("sqrt(-4)"), /negativo/);
  assert.throws(() => calc("ln(0)"), /maior que zero/);
  assert.throws(() => calc("(2+3"), /Parênteses/);
  assert.throws(() => calc("2+"), /incompleta/);
  assert.throws(() => calc("abc"), /inválida/);
  assert.throws(() => calc("(-8)^(1/3)"), /inválido/);
});

test("fechamento automático de parênteses", () => {
  assert.equal(autoClose("sin(30"), "sin(30)");
  assert.equal(calc(autoClose("2*(3+(4")), "14");
});

test("resultado grande volta a ser lido como número", () => {
  const big = calc("10^21");
  assert.equal(big, "1E+21");
  assert.equal(calc(`${big}+1`), "1E+21");
});

test("ferramentas de rotina", () => {
  const byId = (id) => Tools.list.find((tool) => tool.id === id);
  assert.equal(byId("discount").compute({ price: 200, rate: 15 })[0].text, "170,00");
  assert.equal(byId("simple").compute({ capital: 1000, rate: 2, months: 6 })[1].text, "1.120,00");
  assert.equal(byId("margin").compute({ cost: 60, sale: 100 })[1].text, "40,00%");
  assert.equal(Tools.convert(1, "km", "m"), 1000);
  assert.equal(Tools.convert(100, "c", "f"), 212);
  assert.equal(Tools.convert(1, "kg", "m"), null);
});

const { toggleSign, wrapNegative, pretty } = require("../js/core/engine.js");

test("± com números comuns, funções e notação científica", () => {
  assert.equal(toggleSign("5"), "-5");
  assert.equal(toggleSign("-5"), "5");
  assert.equal(toggleSign("2+5"), "2+(-5)");
  assert.equal(toggleSign("2+(-5)"), "2+5");
  assert.equal(toggleSign("sin(-5)"), "sin(-5)");
  assert.equal(toggleSign("1E-5"), "-1E-5");
  assert.equal(calc(toggleSign("2+1E-5")), "1.99999");
});

test("potência de número negativo", () => {
  assert.equal(calc(`${wrapNegative("-5")}^2`), "25");
});

test("números muito pequenos não viram zero", () => {
  assert.equal(pretty("1E-11"), "1E-11");
  assert.equal(pretty("0"), "0");
});

test("desconto acima de 100% é recusado", () => {
  const discount = Tools.list.find((tool) => tool.id === "discount");
  assert.equal(discount.compute({ price: 50, rate: 120 })[0].label, "Atenção");
});

test("dividir conta, regra de três, média e aumento", () => {
  const run = (id, values) => Tools.list.find((tool) => tool.id === id).compute(values)[0].text;
  assert.equal(run("split", { total: 100, people: 4, tip: 10 }), "27,50");
  assert.equal(run("rule", { a: 2, b: 10, c: 5 }), "25,00");
  assert.equal(run("average", { n1: 6, n2: 8, n3: NaN, n4: NaN }), "7,00");
  assert.equal(run("increase", { price: 200, rate: 10 }), "220,00");
});
