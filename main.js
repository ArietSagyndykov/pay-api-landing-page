const navOpen = document.querySelector(".mobile-nav-open");
const navClose = document.querySelector(".mobile-nav-close");
const primaryNav = document.querySelector(".primary-navigation");

// OPEN sidebar
navOpen.addEventListener("click", () => {
  primaryNav.setAttribute("data-visible", "");
  document.body.classList.add("nav-open");
});

// CLOSE sidebar
navClose.addEventListener("click", () => {
  primaryNav.removeAttribute("data-visible");
  document.body.classList.remove("nav-open");
});
