// The bibliography remains readable if JavaScript is unavailable.
(() => {
  const page = document.querySelector(".publication-index");
  const list = page?.querySelector(".publications");
  if (!list) return;

  const filters = page.querySelector(".publication-filters");
  const toggle = filters.querySelector(".publication-toggle");
  const options = [...filters.querySelectorAll("[data-kind]")];
  const search = page.querySelector(".publication-search");
  const input = search.querySelector("input");
  const status = search.querySelector('[role="status"]');

  const empty = document.createElement("p");
  empty.className = "publication-empty";
  empty.append("No matching publications. ");
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "publication-reset";
  reset.textContent = "Clear filters";
  empty.append(reset);
  list.append(empty);

  function normalize(value) {
    return value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }

  // Read each entry once. Related-version labels, abstracts and BibTeX are deliberately excluded.
  const groups = [...list.querySelectorAll("ol.bibliography")].map((ol) => {
    const heading = ol.previousElementSibling?.matches("h2.bibliography") ? ol.previousElementSibling : null;
    const entries = [...ol.children].map((row) => {
      const kind = normalize(row.querySelector(".abbr abbr")?.textContent || "");
      const fields = [kind, heading?.textContent];
      row.querySelectorAll(".title, .author, .periodical, .links .identifier, .links a[title^='arXiv:']").forEach((el) => {
        if (el.title.endsWith(" version")) return;
        fields.push(el.textContent);
        if (el.title.startsWith("DOI:") || el.title.startsWith("arXiv:")) fields.push(el.title);
      });
      return { row, kind, text: normalize(fields.join(" ")) };
    });
    return { ol, heading, year: heading?.textContent.trim(), entries };
  });

  let active = options[0];

  function update() {
    const query = normalize(input.value);
    // Match a standalone year to the publication year, even when the DOI contains a different year.
    const yearTerm = input.value.match(/(?:^|\s)((?:19|20)\d{2})(?=\s|$)/)?.[1];
    const terms = query ? query.split(" ") : [];
    const key = active.dataset.kind;
    let count = 0;
    for (const { ol, heading, year, entries } of groups) {
      let visible = 0;
      for (const { row, kind, text } of entries) {
        row.hidden = (yearTerm && year && yearTerm !== year) || (key !== "all" && key !== kind) || !terms.every((term) => text.includes(term));
        if (!row.hidden) visible++;
      }
      ol.hidden = visible === 0;
      if (heading) heading.hidden = ol.hidden;
      count += visible;
    }
    empty.hidden = count > 0;
    status.textContent = query || key !== "all" ? count + (count === 1 ? " result" : " results") : "";
  }

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
  }

  function select(button) {
    active = button;
    options.forEach((option) => option.setAttribute("aria-pressed", String(option === active)));
    toggle.textContent = active === options[0] ? "Filter" : active.textContent.trim();
    toggle.setAttribute("aria-label", "Filter publications, selected: " + active.textContent.trim());
    closeMenu();
    update();
  }

  options.forEach((button) =>
    button.addEventListener("click", () => {
      select(button);
      if (toggle.offsetWidth) toggle.focus({ preventScroll: true });
    })
  );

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
    if (event.key === "Escape" && toggle.offsetWidth) {
      closeMenu();
      toggle.focus();
    }
  });
  window.addEventListener("resize", closeMenu);
  input.addEventListener("input", update);
  reset.addEventListener("click", () => {
    input.value = "";
    select(options[0]);
    input.focus();
  });

  // Preserve title/abstract handling in common.js. A version link may point outside the current results.
  function revealTarget() {
    const target = list.querySelector(".col-sm:target");
    if (!target?.closest("li[hidden]")) return;
    if (active !== options[0] && active.dataset.kind !== normalize(target.closest("li").querySelector(".abbr abbr")?.textContent || "")) {
      select(options[0]);
    }
    if (target.closest("li[hidden]")) {
      input.value = "";
      update();
    }
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }

  filters.hidden = false;
  search.hidden = false;
  select(options[0]);
  revealTarget();
  window.addEventListener("hashchange", revealTarget);
  window.addEventListener("pageshow", update);
})();
