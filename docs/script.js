const filterButtons = [...document.querySelectorAll(".filter")];
const cards = [...document.querySelectorAll(".resource-card")];
const sections = [...document.querySelectorAll("[data-category-section]")];
const searchInput = document.querySelector("#resource-search");
const emptyState = document.querySelector(".empty-state");

let activeFilter = "all";

function updateResources() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("es");
    const matchesSearch = !query || searchableText.includes(query);
    const visible = matchesCategory && matchesSearch;

    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  sections.forEach((section) => {
    section.hidden = !section.querySelector(".resource-card:not([hidden])");
  });

  document.querySelectorAll("[data-group-heading]").forEach((heading) => {
    const section = heading.closest("[data-category-section]");
    const group = heading.dataset.groupHeading;
    heading.hidden = !section.querySelector(`.resource-card[data-resource-group="${group}"]:not([hidden])`);
  });

  emptyState.classList.toggle("is-visible", visibleCount === 0);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateResources();
  });
});

searchInput.addEventListener("input", updateResources);
document.querySelector("#year").textContent = new Date().getFullYear();
