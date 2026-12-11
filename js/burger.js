const button = document.querySelector(".menu_toggle");
const menu = document.querySelector(".nav_list");

button.addEventListener("click", () => {
  // Skifter menuens synlighed og opdaterer knappens status.
  const isOpen = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav_list a").forEach((link) => {
  link.addEventListener("click", () => {
    // Lukker menuen, når et menupunkt vælges.
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", false);
  });
});
