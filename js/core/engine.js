/* Motor de cálculo: não depende do DOM e pode ser testado no Node. */
(function (root) {
  "use strict";

  const TOKEN = /\d*\.?\d+(?:E[+-]?\d+)?|asin|acos|atan|sin|cos|tan|sqrt|cbrt|ln|log|abs|exp|pi|e|[+\-*/^()%!]/g;
  const isNumber = (token) => /^\d/.test(token);
  const endsValue = (token) => isNumber(token) || [")", "pi", "e", "!", "%"].includes(token);
  const startsValue = (token) => isNumber(token) || token === "(" || /^[a-z]/.test(token);

  function tokenize(input) {
    const text = input
      .replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-")
      .replaceAll(",", ".").replace(/\s/g, "");
    const tokens = text.match(TOKEN) || [];
    if (tokens.join("") !== text) throw new Error("Expressão inválida");

    // Multiplicação implícita: 2π, 2(3+4), (1+2)(3+4), 3sin(30)
    return tokens.flatMap((token, i) =>
      i < tokens.length - 1 && endsValue(token) && startsValue(tokens[i + 1]) ? [token, "*"] : [token]
    );
  }

  function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) throw new Error("Fatorial pede um inteiro de 0 a 170");
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  }

  function evaluate(input, { angle = "DEG" } = {}) {
    const tokens = tokenize(input);
    let index = 0;
    let endedWithPercent = false; // o último termo lido terminou em "%"?
    let termIsPercent = false;    // o termo somado/subtraído é só "n%"?

    const peek = () => tokens[index];
    const take = () => tokens[index++];
    const toRadians = (n) => (angle === "DEG" ? (n * Math.PI) / 180 : n);
    const fromRadians = (n) => (angle === "DEG" ? (n * 180) / Math.PI : n);
    const clean = (n) => (Math.abs(n) < 1e-12 ? 0 : n);

    const functions = {
      sin: (n) => clean(Math.sin(toRadians(n))),
      cos: (n) => clean(Math.cos(toRadians(n))),
      tan: (n) => {
        const r = toRadians(n);
        if (Math.abs(Math.cos(r)) < 1e-12) throw new Error("Tangente indefinida neste ângulo");
        return clean(Math.tan(r));
      },
      asin: (n) => { if (Math.abs(n) > 1) throw new Error("Valor fora do domínio da função"); return fromRadians(Math.asin(n)); },
      acos: (n) => { if (Math.abs(n) > 1) throw new Error("Valor fora do domínio da função"); return fromRadians(Math.acos(n)); },
      atan: (n) => fromRadians(Math.atan(n)),
      sqrt: (n) => { if (n < 0) throw new Error("Raiz de número negativo"); return Math.sqrt(n); },
      cbrt: Math.cbrt,
      ln: (n) => { if (n <= 0) throw new Error("Logaritmo exige valor maior que zero"); return Math.log(n); },
      log: (n) => { if (n <= 0) throw new Error("Logaritmo exige valor maior que zero"); return Math.log10(n); },
      abs: Math.abs,
      exp: Math.exp,
    };

    function parseAdd() {
      let value = parseMultiply();
      while (peek() === "+" || peek() === "-") {
        const op = take();
        const right = parseMultiply();
        if (termIsPercent) {
          // Como numa calculadora de bolso: 200 + 10% = 220 e 200 − 10% = 180
          value *= op === "+" ? 1 + right : 1 - right;
        } else {
          value = op === "+" ? value + right : value - right;
        }
      }
      return value;
    }

    function parseMultiply() {
      let value = parseUnary();
      let onlyPercent = endedWithPercent;
      while (peek() === "*" || peek() === "/") {
        onlyPercent = false;
        const op = take();
        const right = parseUnary();
        if (op === "/" && right === 0) throw new Error("Não é possível dividir por zero");
        value = op === "*" ? value * right : value / right;
      }
      termIsPercent = onlyPercent;
      return value;
    }

    function parseUnary() {
      if (peek() === "+") { take(); return parseUnary(); }
      if (peek() === "-") { take(); return -parseUnary(); }
      return parsePower();
    }

    function parsePower() {
      const base = parsePostfix();
      if (peek() !== "^") return base;
      take();
      const exponent = parseUnary();
      endedWithPercent = false;
      return Math.pow(base, exponent);
    }

    function parsePostfix() {
      let value = parsePrimary();
      let lastOp = null;
      while (peek() === "%" || peek() === "!") {
        lastOp = take();
        value = lastOp === "%" ? value / 100 : factorial(value);
      }
      endedWithPercent = lastOp === "%";
      return value;
    }

    function parsePrimary() {
      const token = take();
      if (token === undefined) throw new Error("Expressão incompleta");
      if (token === "(") {
        const value = parseAdd();
        if (take() !== ")") throw new Error("Parênteses incompletos");
        return value;
      }
      if (isNumber(token)) return Number(token);
      if (token === "pi") return Math.PI;
      if (token === "e") return Math.E;
      if (functions[token]) {
        if (take() !== "(") throw new Error(`Use ${token}(valor)`);
        const argument = parseAdd();
        if (take() !== ")") throw new Error("Parênteses incompletos");
        return functions[token](argument);
      }
      throw new Error("Expressão inválida");
    }

    const result = parseAdd();
    if (index !== tokens.length) throw new Error("Expressão inválida");
    return result;
  }

  /** Fecha automaticamente os parênteses que ficaram abertos. */
  function autoClose(expression) {
    const open = (expression.match(/\(/g) || []).length - (expression.match(/\)/g) || []).length;
    return open > 0 ? expression + ")".repeat(open) : expression;
  }

  /** Arredonda ruído de ponto flutuante (0,1 + 0,2) e devolve texto reutilizável na expressão. */
  function format(value) {
    if (!Number.isFinite(value)) throw new Error("Resultado inválido");
    const rounded = Number(value.toPrecision(12));
    return String(Object.is(rounded, -0) ? 0 : rounded).replace("e", "E");
  }

  const NUMBER = String.raw`(?:\d+\.?\d*|\.\d+)(?:E[+-]?\d+)?`;

  /** Inverte o sinal do último número da expressão (tecla ±). */
  function toggleSign(expression) {
    if (!expression) return "-";
    if (expression === "-") return "";
    // (-5) volta a ser 5, mas os parênteses de uma função, como sin(-5), ficam
    const wrapped = expression.match(new RegExp(String.raw`(?<![a-z])\(-(${NUMBER})\)$`));
    if (wrapped) return expression.slice(0, wrapped.index) + wrapped[1];
    const trailing = expression.match(new RegExp(`${NUMBER}$`));
    if (!trailing) return expression;
    const before = expression.slice(0, trailing.index);
    if (before === "") return `-${trailing[0]}`;
    if (before === "-") return trailing[0];
    return `${before}(-${trailing[0]})`;
  }

  /** Coloca entre parênteses uma expressão que é só um número negativo. */
  function wrapNegative(expression) {
    return new RegExp(`^-${NUMBER}$`).test(expression) ? `(${expression})` : expression;
  }

  /** Texto do resultado em português; números minúsculos saem em notação científica. */
  function pretty(value) {
    const n = Number(value);
    if (n !== 0 && Math.abs(n) < 1e-6) return Number(n.toPrecision(12)).toExponential().replace(".", ",").replace("e", "E");
    return new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 10 }).format(n);
  }

  const api = { evaluate, autoClose, format, toggleSign, wrapNegative, pretty };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CalcEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
