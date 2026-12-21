// Loaded only by the activities layout. Without JavaScript, all entries remain visible.
(() => {
  const page = document.querySelector(".academic-activities");
  if (!page) return;

  const heading = page.querySelector(".activity-heading");
  const title = heading.querySelector("h1");
  const filters = heading.querySelector(".activity-filters");
  const toggle = filters.querySelector(".activity-toggle");
  const buttons = filters.querySelectorAll("[data-filter]");
  const rows = page.querySelectorAll(".activity-row");
  const years = page.querySelectorAll(".activity-year");
  const empty = page.querySelector(".activity-empty");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
  }

  function select(button) {
    const key = button.dataset.filter;
    buttons.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
    toggle.textContent = key === "all" ? "Filter" : button.dataset.short || button.textContent.trim();
    toggle.setAttribute("aria-label", "Filter activities, selected: " + button.textContent.trim());

    rows.forEach((row) => {
      row.hidden = key !== "all" && !row.dataset.types.split(/\s+/).includes(key);
    });
    years.forEach((year) => {
      year.hidden = !year.querySelector(".activity-row:not([hidden])");
    });
    empty.hidden = !!page.querySelector(".activity-year:not([hidden])");

    closeMenu();
    if (heading.classList.contains("has-menu")) toggle.focus({ preventScroll: true });
  }

  buttons.forEach((button) => button.addEventListener("click", () => select(button)));
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("click", (event) => {
    if (!filters.contains(event.target)) closeMenu();
  });
  filters.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !filters.contains(event.relatedTarget)) closeMenu();
  });
  filters.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && heading.classList.contains("has-menu")) {
      closeMenu();
      toggle.focus();
    }
  });

  // Measure the actual single-line layout, including the current font and gap.
  function fitFilters() {
    const focused = document.activeElement;
    const wasMenu = heading.classList.contains("has-menu");
    heading.classList.remove("has-menu");
    const gap = parseFloat(getComputedStyle(heading).columnGap);
    const needed = title.getBoundingClientRect().width + gap + filters.getBoundingClientRect().width;
    const useMenu = needed > heading.getBoundingClientRect().width;
    heading.classList.toggle("has-menu", useMenu);
    if (useMenu === wasMenu) return;
    closeMenu();
    if (useMenu && filters.contains(focused)) toggle.focus({ preventScroll: true });
    if (!useMenu && focused === toggle) {
      filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    }
  }

  filters.hidden = false;
  select(buttons[0]);
  fitFilters();
  if (document.fonts) document.fonts.ready.then(fitFilters);
  if ("ResizeObserver" in window) {
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fitFilters);
    });
    observer.observe(heading);
    observer.observe(title);
  } else {
    window.addEventListener("resize", fitFilters);
  }
})();
