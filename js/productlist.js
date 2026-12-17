// Supabase forbindelse
const url = "https://usbufthbnhlbzbokcisk.supabase.co";
const key = "sb_publishable_COMAXMULOr9c-nuwvfScww_1viBawbc";

// Finder HTML-elementerne
const releaseGrid = document.querySelector("#release-grid");
const sortFilter = document.querySelector("#sort-filter");
// Filter panel elements
const filterToggle = document.querySelector("#filter-toggle");
const genrePanel = document.querySelector("#genre-panel");
const closeFilter = document.querySelector("#close-filter");
const clearFilters = document.querySelector("#clear-filters");

// Opens and closes the genre filter panel
filterToggle.addEventListener("click", () => {
  genrePanel.hidden = !genrePanel.hidden;
  filterToggle.setAttribute("aria-expanded", !genrePanel.hidden);
});

// Closes the genre filter panel
closeFilter.addEventListener("click", () => {
  genrePanel.hidden = true;
  filterToggle.setAttribute("aria-expanded", "false");
});

// Clears all selected genre checkboxes
clearFilters.addEventListener("click", () => {
  document.querySelectorAll(".genre-options input").forEach((checkbox) => {
    checkbox.checked = false;
  });
});
// Henter alle releases fra Supabase
fetch(`${url}/rest/v1/releases?select=*,tracks(*)`, {
  headers: {
    apikey: key,
  },
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Kunne ikke hente releases fra Supabase");
    }

    return response.json();
  })

  .then((data) => {
    // Gemmer den oprindelige rækkefølge
    const defaultReleases = [...data];

    // Sorterer releases efter dato, nyeste først
    data.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));

    // Viser releases på siden
    function renderReleases(releases) {
      // Rydder de eksisterende kort
      releaseGrid.innerHTML = "";

      // Opretter et kort for hver release
      releases.forEach((release) => {
        const releaseCard = document.createElement("article");
        releaseCard.classList.add("release-card");

        // Coverbilledet hentes fra Supabase Storage
        const coverUrl = `${url}/storage/v1/object/public/covers/${release.slug}.webp`;

        releaseCard.innerHTML = `
          <a class="release-cover-link" href="productdetails.html?slug=${encodeURIComponent(release.slug)}">
            <img
              class="release-cover"
              src="${coverUrl}"
              alt="Cover for ${release.title}"
            />
          </a>

          <div class="release-info">
            <h3>${release.title}</h3>
            <p class="release-artist">${release.artist}</p>

            <a class="release-details" href="productdetails.html?slug=${encodeURIComponent(release.slug)}">
              VIEW RELEASE
            </a>
          </div>
        `;

        releaseGrid.appendChild(releaseCard);
      });
    }

    // Viser nyeste releases som standard
    renderReleases(data);

    // Lytter efter ændringer i sorteringsmenuen
    sortFilter.addEventListener("change", () => {
      let sortedReleases = [];

      if (sortFilter.value === "newest") {
        sortedReleases = [...data].sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
      } else if (sortFilter.value === "oldest") {
        sortedReleases = [...data].sort((a, b) => new Date(a.release_date) - new Date(b.release_date));
      } else {
        sortedReleases = [...defaultReleases];
      }

      renderReleases(sortedReleases);
    });
  })

  .catch((error) => {
    console.error("Fejl:", error);
    releaseGrid.textContent = "Releases kunne ikke indlæses.";
  });
