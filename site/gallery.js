const main = document.querySelector("main");
const shade = document.querySelector("#shade");
const compact = matchMedia("(max-width: 1199px)");
const mobile = matchMedia("(max-width: 830px)");
const panels = [...document.querySelectorAll(".rail")];
const toggle = panel => document.querySelector('[aria-controls="' + panel.id + '"]');
let drawer;

function syncPanels() {
  main.inert = !!drawer;
  document.querySelector(".skip").inert = !!drawer;
  shade.hidden = !drawer;
  for (const panel of panels) {
    panel.inert = !!drawer && panel !== drawer;
    panel.classList.toggle("open", panel === drawer);
    toggle(panel).setAttribute("aria-expanded", String(panel === drawer ||
      (panel.id === "nav" ? !mobile.matches : !compact.matches && !document.body.classList.contains("guide-off"))));
  }
}

function dismiss() {
  const panel = drawer;
  drawer = null;
  syncPanels();
  if (panel) toggle(panel).focus();
}
for (const panel of panels) {
  toggle(panel).addEventListener("click", () => {
    if (compact.matches) drawer = panel;
    else document.body.classList.remove("guide-off");
    syncPanels();
    panel.querySelector("[data-close]").focus();
  });
  panel.querySelector("[data-close]").addEventListener("click", () => {
    if (drawer) return dismiss();
    document.body.classList.add("guide-off");
    syncPanels();
    toggle(panel).focus();
  });
  panel.addEventListener("click", event => {
    if (drawer && event.target.closest("a")) dismiss();
  });
}
shade.addEventListener("click", dismiss);
document.addEventListener("keydown", event => {
  if (drawer && event.key === "Escape") dismiss();
});
for (const breakpoint of [compact, mobile]) breakpoint.addEventListener("change", dismiss);
syncPanels();

const form = document.querySelector(".filters");
const gallery = document.querySelector("#gallery");
const search = form.elements.q;
const categories = [...document.querySelectorAll("[data-filter]")];
const cards = [...document.querySelectorAll(".card")];
const details = [...document.querySelectorAll(".detail")];
const home = document.querySelector('[data-tab="discover"]');
const language = document.querySelector(".language");
const alternate = language.href;

if (gallery) {
  const count = document.querySelector("#count");
  const suffix = count.textContent.slice(1);
  const singular = document.documentElement.lang === "nl" ? " voorbeeld" : " preview";
  const searchable = cards.map(card => {
    const detail = document.getElementById(card.hash.slice(1));
    const description = [...detail.querySelectorAll(".summary p, .example h3, .example p, .parts")];
    return [card, ...description].map(item => item.textContent).join(" ").toLowerCase();
  });
  const empty = document.querySelector("#empty");
  const featured = document.querySelector(".featured");
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") || "";
  let category = categories.find(button => button.dataset.filter === params.get("category"))?.dataset.filter || "";

  function filter() {
    const query = search.value.trim().toLowerCase();
    for (const button of categories) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    let matches = 0;
    for (const [index, card] of cards.entries()) {
      card.hidden = (category && card.dataset.category !== category) ||
        !searchable[index].includes(query);
      if (!card.hidden) matches++;
    }
    featured.hidden = !!(query || category);
    empty.hidden = matches > 0;
    count.textContent = matches + (matches === 1 ? singular : suffix);
  }

  let previous;
  let scroll = 0;
  function show({ keepFocus = false } = {}) {
    const id = location.hash.slice(1);
    const current = details.find(item => item.id === id);
    if (!previous && current) scroll = main.scrollTop;
    for (const item of details) item.hidden = item !== current;
    gallery.hidden = !!current;
    const tab = id === "quote-contract" ? "contract" : "discover";
    for (const link of document.querySelectorAll("[data-tab]")) {
      if (link.dataset.tab === tab) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    language.href = alternate + (current ? location.hash : "");
    filter();
    if (current) {
      main.scrollTop = 0;
      current.querySelector("h2").focus({preventScroll:true});
    } else if (previous && !keepFocus) {
      main.scrollTop = scroll;
      const link = cards.find(card => !card.hidden && card.hash === "#" + previous.id);
      (link || home).focus({preventScroll:true});
    }
    previous = current;
  }
  function browse() {
    if (previous) {
      history.replaceState(null, "", location.pathname + location.search);
      show({ keepFocus: true });
      main.scrollTop = 0;
    }
    filter();
  }
  form.addEventListener("submit", event => { event.preventDefault(); browse(); });
  search.addEventListener("input", browse);
  for (const button of categories) {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      browse();
    });
  }
  document.querySelector("#clear").addEventListener("click", () => {
    search.value = category = "";
    browse();
    search.focus();
  });
  for (const link of document.querySelectorAll(".back")) {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState(null, "", location.pathname + location.search);
      show();
    });
  }
  window.addEventListener("hashchange", show);
  show();
}
