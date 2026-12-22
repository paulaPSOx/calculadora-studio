"use strict";

/* ---------- Menu lateral ---------- */
const menu = $("#menu");
const menuButton = $("#menu-open");
const closeButton = $("#menu-close");
const wideScreen = matchMedia("(min-width: 1100px) and (min-height: 521px)");

function openMenu() {
  if (wideScreen.matches) {
    // No desktop o menu permanece no fluxo visual, sem bloquear a calculadora.
    if (!menu.open) menu.setAttribute("open", "");
  } else if (!menu.open) {
    menu.showModal();
  }
  menuButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  if (menu.open) menu.close();
  menu.removeAttribute("open");
  menuButton.setAttribute("aria-expanded", "false");
}

function syncMenu() {
  closeMenu();
  if (wideScreen.matches) openMenu();
}

menuButton.addEventListener("click", () => {
  if (menu.open) closeMenu();
  else openMenu();
});

closeButton.addEventListener("click", closeMenu);

menu.addEventListener("click", (event) => {
  if (event.target === menu && menu.matches(":modal")) closeMenu();
});

menu.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMenu();
});

wideScreen.addEventListener("change", syncMenu);
syncMenu();
