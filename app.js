const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const interestInputs = document.querySelectorAll('input[name="interest"]');
const form = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

document.querySelectorAll("[data-inquiry]").forEach((button) => {
  button.addEventListener("click", () => {
    const matchingInput = Array.from(interestInputs).find(
      (input) => input.value === button.dataset.inquiry,
    );
    if (matchingInput) matchingInput.checked = true;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector("#contact")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    document.querySelector("#contact input[name='name']")?.focus({ preventScroll: true });
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (formStatus) {
    formStatus.textContent =
      "This presentation form is not connected yet. Connect it to the company’s chosen inbox or CRM before launch.";
  }
});
