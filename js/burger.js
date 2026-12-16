// Find the menu buttons and link list in the HTML.
const button = document.querySelector(".menu_toggle");
const menu = document.querySelector(".nav_list");
const closeButton = document.querySelector(".close_btn");

// Close the menu and reset the button states.
function closeMenu() {
  menu.classList.remove("open");
  button.setAttribute("aria-expanded", "false");
  closeButton.classList.remove("open");
}

// The menu button opens and closes the menu.
button.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    closeButton.classList.add("open");
  } else {
    closeButton.classList.remove("open");
  }
});

// The close button closes the expanded menu.
closeButton.addEventListener("click", closeMenu);

// Selecting a navigation link closes the menu.
document.querySelectorAll(".nav_list a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

// The hero music button opens the music section.
const heroMusicButton = document.querySelector(".hero_music_btn");

if (heroMusicButton) {
  heroMusicButton.addEventListener("click", () => {
    window.location.hash = "music";
  });
}

// Pressing Escape closes the menu.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});
