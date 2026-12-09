const filters = document.querySelector("[data-filters]");

if (filters) {
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-brand]")];
  const status = document.querySelector("[data-count]");
  filters.hidden = false;

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    buttons.forEach((choice) => {
      choice.setAttribute("aria-pressed", String(choice === button));
    });

    const brand = button.dataset.filter;
    let visible = 0;
    for (const card of cards) {
      card.hidden = brand !== "all" && card.dataset.brand !== brand;
      if (!card.hidden) visible += 1;
    }
    status.textContent = `Показано карточек: ${visible} из ${cards.length}`;
  });
}
