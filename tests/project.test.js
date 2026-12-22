const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const exists = (file) => fs.existsSync(path.join(__dirname, "..", file));
const pages = ["index.html", "guia.html"];
const local = pages.flatMap((page) => [...read(page).matchAll(/(?:href|src)="((?:css|js|assets)\/[^"]+)"/g)].map((m) => m[1]));
const cached = read("sw.js").split("const FILES = [")[1].split("];")[0].match(/"([^"]+)"/g).map((item) => item.slice(1, -1));

test("arquivos usados pelas páginas existem e funcionam offline", () => {
  for (const file of local) {
    assert.ok(exists(file), `não existe: ${file}`);
    assert.ok(cached.includes(file), `fora do cache: ${file}`);
  }
  for (const file of cached) assert.ok(exists(file), `cache aponta para arquivo ausente: ${file}`);
});

test("guia de uso está acessível pelo menu e no cache offline", () => {
  assert.ok(read("index.html").includes('href="guia.html"'));
  assert.match(read("guia.html"), /id="basica"/);
  assert.match(read("guia.html"), /id="cientifica"/);
  assert.match(read("guia.html"), /id="ferramentas"/);
  assert.ok(cached.includes("guia.html"));
  assert.ok(cached.includes("css/guide.css"));
});
