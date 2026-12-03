'use strict';



/**
 * add event on element
 */

const addEventOnElem = function (elem, type, callback) {
  if (elem.length > 1) {
    for (let i = 0; i < elem.length; i++) {
      elem[i].addEventListener(type, callback);
    }
  } else {
    elem.addEventListener(type, callback);
  }
}



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const toggleNavbar = function () { navbar.classList.toggle("active"); }

addEventOnElem(navTogglers, "click", toggleNavbar);

const closeNavbar = function () { navbar.classList.remove("active"); }

addEventOnElem(navLinks, "click", closeNavbar);



/**
 * header & back top btn active
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});

/**
 * Workout library filters
 */
const workoutFilters = document.querySelectorAll("[data-filter-group]");
const workoutCards = document.querySelectorAll(".workout-card");
const resultsCount = document.querySelector("[data-results-count]");
const emptyState = document.querySelector("[data-filter-empty]");
const selectedFilters = { audience: "all", location: "all" };

const themeToggle = document.querySelector("[data-theme-toggle]");
const savedTheme = localStorage.getItem("fitterx-theme");
if (savedTheme === "light") document.documentElement.dataset.theme = "light";
if (themeToggle) {
  const syncThemeToggle = function () {
    const light = document.documentElement.dataset.theme === "light";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.innerHTML = `<span aria-hidden="true">${light ? "☾" : "☼"}</span>`;
  };
  syncThemeToggle();
  themeToggle.addEventListener("click", function () {
    const light = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.setItem("fitterx-theme", light ? "light" : "dark");
    syncThemeToggle();
  });
}

const updateWorkoutLibrary = function () {
  let visibleCount = 0;

  workoutCards.forEach(function (card) {
    const matchesAudience = selectedFilters.audience === "all" || card.dataset.audience === selectedFilters.audience;
    const matchesLocation = selectedFilters.location === "all" || card.dataset.location === selectedFilters.location;
    const isVisible = matchesAudience && matchesLocation;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (resultsCount) resultsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "workout" : "workouts"}`;
  if (emptyState) emptyState.hidden = visibleCount > 0;
};

workoutFilters.forEach(function (button) {
  button.addEventListener("click", function () {
    const group = button.dataset.filterGroup;
    selectedFilters[group] = button.dataset.filter;

    document.querySelectorAll(`[data-filter-group="${group}"]`).forEach(function (option) {
      const isSelected = option === button;
      option.classList.toggle("is-selected", isSelected);
      option.setAttribute("aria-pressed", String(isSelected));
    });

    updateWorkoutLibrary();
  });
});
