const header = document.querySelector(".site-header");
const viewTriggers = document.querySelectorAll(".view-trigger");
const panels = document.querySelectorAll(".view-panel");
const navButtons = document.querySelectorAll(".nav-links .view-trigger:not(.home-bubble)");
const homeBubble = document.querySelector(".home-bubble");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".principle-card");

const syncHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

const showView = (view) => {
  panels.forEach((panel) => {
    const isActive = panel.dataset.panel === view;
    panel.hidden = !isActive;
    panel.classList.toggle("is-active", isActive);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === view);
  });
  homeBubble.classList.toggle("is-active", view === "home");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
};

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

viewTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    showView(trigger.dataset.view);
  });
});

if (window.location.hash) {
  const initialView = window.location.hash.slice(1);
  const hasPanel = [...panels].some((panel) => panel.dataset.panel === initialView);

  showView(hasPanel ? initialView : "home");
} else {
  showView("home");
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filters.forEach((item) => item.classList.toggle("active", item === button));
    cards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
