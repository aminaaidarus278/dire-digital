document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header-minimal");
  const toggle = document.querySelector(".nav-toggle");

  if (!header || !toggle) return;

  toggle.addEventListener("click", () => {
    header.classList.toggle("nav-open");
  });
});