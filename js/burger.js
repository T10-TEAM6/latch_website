// Finder burgermenuens knapper og linkliste i HTML'en.
const button = document.querySelector(".menu_toggle");
const menu = document.querySelector(".nav_list");
const closeButton = document.querySelector(".close_btn");

// Lukker menuen og nulstiller knappernes status.
function closeMenu() {
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", "false");
  closeButton.classList.remove("open");
}

// Burgerknappen åbner og lukker menuen.
button.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    closeButton.classList.add("open");
  } else {
    closeButton.classList.remove("open");
  }
});

// Lukknappen lukker den udvidede menu.
closeButton.addEventListener("click", closeMenu);

// Et valgt menupunkt lukker menuen.
document.querySelectorAll(".nav_list a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

// The hero music button opens the music section.
document.querySelector(".hero_music_btn").addEventListener("click", () => {
  window.location.hash = "music";
});

// Escape lukker menuen fra tastaturet.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
