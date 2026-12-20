"use strict";

const filters = document.querySelector(".filters");
const cards = [...document.querySelectorAll(".gallery article")];
const dialog = document.querySelector("dialog");

// Without JavaScript, all three studies and their notes remain in the page.
filters.hidden = false;
for (const filter of filters.querySelectorAll("button")) {
  filter.addEventListener("click", () => {
    for (const option of filters.querySelectorAll("button")) {
      option.setAttribute("aria-pressed", String(option === filter));
    }
    const category = filter.dataset.filter;
    for (const card of cards) {
      card.hidden = category !== "all" && category !== card.dataset.category;
    }
    const count = cards.filter(card => !card.hidden).length;
    document.querySelector("#count").textContent =
      `${count} ${count === 1 ? "concept" : "concepts"} shown`;
  });
}

if (typeof dialog.showModal === "function") {
  for (const card of cards) {
    const heading = card.querySelector("h3");
    const notes = card.querySelector(".detail");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML = '<span class="round"><svg class="icon" aria-hidden="true"><use href="#plus"/></svg></span>';
    button.prepend(heading.textContent);
    heading.replaceChildren(button);
    notes.hidden = true;

    button.addEventListener("click", () => {
      dialog.querySelector("h2").textContent = heading.textContent;
      for (const selector of ["img", ".figure", ".tag", ".detail"]) {
        const copy = card.querySelector(selector).cloneNode(true);
        copy.hidden = false;
        dialog.querySelector(selector).replaceWith(copy);
      }
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

const links = [...document.querySelectorAll("nav a")];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector("header");
function updateNavigation() {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let active = 0;
  for (let i = 1; i < sections.length; i++) {
    if (atBottom || sections[i].getBoundingClientRect().top <= header.offsetHeight + 2) active = i;
  }
  links.forEach((link, i) => {
    if (active === i) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();
