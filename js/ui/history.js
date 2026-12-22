"use strict";

/* ---------- Histórico ---------- */
function renderHistory() {
  el.historyCount.textContent = state.history.length;
  el.historyList.replaceChildren();
  if (!state.history.length) {
    el.historyList.innerHTML = '<div class="empty-history"><strong>Seu histórico começa aqui</strong><span>Os cálculos feitos aparecem nesta lista.</span></div>';
    return;
  }
  state.history.forEach((item) => {
    const article = document.createElement("article");
    article.className = "history-item";
    article.innerHTML = '<div class="history-item-top"><span class="history-expression"></span><time class="history-time"></time></div><div class="history-result-row"><strong class="history-result"></strong><button class="history-use" type="button">Usar</button></div>';
    article.querySelector(".history-expression").textContent = `${formatDisplay(item.expression)} =`;
    const time = article.querySelector("time");
    time.dateTime = item.time;
    time.textContent = new Date(item.time).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    article.querySelector(".history-result").textContent = prettyResult(item.result);
    article.querySelector(".history-use").addEventListener("click", () => {
      Object.assign(state, { expression: item.result, lastResult: item, resultShown: true });
      if (state.mode === "tools") setMode("basic");
      render();
      showToast("Resultado carregado.");
    });
    el.historyList.append(article);
  });
}
$("#clear-history").addEventListener("click", () => {
  if (!state.history.length) return showToast("O histórico já está vazio.");
  state.history = [];
  saveHistory();
  renderHistory();
  showToast("Histórico apagado.");
});

$("#copy-result").addEventListener("click", async () => {
  const raw = state.resultShown && state.lastResult ? state.lastResult.result : state.expression;
  if (!raw) return showToast("Não há resultado para copiar.");
  try { await navigator.clipboard.writeText(raw.replaceAll(".", ",")); showToast("Copiado!"); }
  catch { showToast("Não foi possível copiar neste navegador."); }
});
