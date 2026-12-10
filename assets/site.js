const cards = [...document.querySelectorAll(".lab-card")];
const filters = [...document.querySelectorAll(".filter-chip")];
const search = document.querySelector("#lab-search");
const status = document.querySelector("#results-status");
const emptyState = document.querySelector("#empty-state");
const resetButton = document.querySelector(".reset-filters");

let activeFilter = "all";

function normalize(value) {
  return value
    .toLocaleLowerCase("cs")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function updateCards() {
  const query = normalize(search.value.trim());
  let visible = 0;

  for (const card of cards) {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesQuery = normalize(`${card.textContent} ${card.dataset.search}`).includes(query);
    card.hidden = !(matchesFilter && matchesQuery);
    if (!card.hidden) visible += 1;
  }

  emptyState.hidden = visible !== 0;
  status.textContent = `Zobrazeno ${visible} ${visible === 1 ? "laboratoř" : visible >= 2 && visible <= 4 ? "laboratoře" : "laboratoří"}`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateCards();
  });
});

search.addEventListener("input", updateCards);
resetButton.addEventListener("click", () => {
  activeFilter = "all";
  search.value = "";
  filters.forEach((button) => {
    const selected = button.dataset.filter === "all";
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  updateCards();
  search.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    updateCards();
    search.blur();
  }
});
