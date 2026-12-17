// ========================================
// SUPABASE CONNECTION
// ========================================

const url = "https://usbufthbnhlbzbokcisk.supabase.co";
const key = "sb_publishable_COMAXMULOr9c-nuwvfScww_1viBawbc";

3; // ========================================
// HTML ELEMENTS
// ========================================

const releaseGrid = document.querySelector("#release-grid");
const sortFilter = document.querySelector("#sort-filter");

const filterToggle = document.querySelector("#filter-toggle");
const genrePanel = document.querySelector("#genre-panel");
const closeFilter = document.querySelector("#close-filter");
const clearFilters = document.querySelector("#clear-filters");

// ========================================
// MUSIC PREVIEWS
// ========================================

// Temporary matching of previews to releases.
// These can be changed without editing the player.

const previews = {
  "echo-before-dark": {
    artist: "Andrew",
    title: "Should Be Dark By Now",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Andrew%20-%20Should%20Be%20Dark%20By%20Now%20.mp3",
  },

  "resonance-of-muted-joy": {
    artist: "Vlad Arapasu",
    title: "Time",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/B2.%20Vlad%20Arapasu%20-%20Time%2044k16.mp3",
  },

  "jungle-julia-ep": {
    artist: "Leanca",
    title: "Hide And Seek",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Leanca%20-%20Hide%20And%20Seek%20mp3.mp3",
  },

  "sunset-ep": {
    artist: "VENDi",
    title: "Sunset",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/VENDi%20-%20Sunset%20mp3.mp3",
  },

  "transfusion-ep": {
    artist: "Chrivu",
    title: "Transfusion (Robert Apetrei Remix)",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Chrivu%20-%20Transfusion%20(Robert%20Apetrei%20Remix)%20.mp3",
  },

  "neutral-density-ep": {
    artist: "Pachh",
    title: "Neutral Density (RQZ Remix)",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Pachh%20-%20Neutral%20Density%20(RQZ%20Remix)%20mp3.mp3",
  },

  "tokuni-ep": {
    artist: "Chrivu",
    title: "Questline",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Chrivu%20-%20Questline%20.mp3",
  },

  "7-year-anniversary-ep": {
    artist: "Sonohat",
    title: "Shadow Dancing",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Sonohat%20-%20Shadow%20Dancing%20mp3.mp3",
  },

  "enless-week": {
    artist: "Chrivu",
    title: "Pseudonym",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Chrivu%20-%20Pseudonym%20mp3.mp3",
  },

  karmico: {
    artist: "Sonohat",
    title: "Tunnels",
    url: "https://usbufthbnhlbzbokcisk.supabase.co/storage/v1/object/public/music-previews/Sonohat%20-%20Tunnels%20mp3.mp3",
  },
};

// ========================================
// AUDIO PLAYER
// ========================================

// One shared audio player ensures only one track plays at a time.

const audio = new Audio();
const previewLength = 60;
let activeButton = null;
let activeProgress = null;
let activeTime = null;

// Format seconds as minutes and seconds.
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Stop the current track and reset its player.
function resetPlayer() {
  audio.pause();
  audio.currentTime = 0;

  if (activeButton) {
    activeButton.textContent = "PLAY";
    activeButton.setAttribute("aria-label", "Play preview");
  }

  if (activeProgress) {
    activeProgress.style.width = "0%";
  }

  if (activeTime) {
    activeTime.textContent = "0:00 / 1:00";
  }

  activeButton = null;
  activeProgress = null;
  activeTime = null;
}

// Update the progress bar while the track plays.
audio.addEventListener("timeupdate", () => {
  if (!activeProgress || !activeTime) return;

  const currentTime = Math.min(audio.currentTime, previewLength);
  const progress = (currentTime / previewLength) * 100;

  activeProgress.style.width = `${progress}%`;
  activeTime.textContent = `${formatTime(currentTime)} / 1:00`;

  // Stop preview after 60 seconds.
  if (audio.currentTime >= previewLength) {
    resetPlayer();
  }
});

// Reset player when a track finishes.
audio.addEventListener("ended", resetPlayer);

// ========================================
// FILTER PANEL
// ========================================

filterToggle.addEventListener("click", () => {
  genrePanel.hidden = !genrePanel.hidden;
  filterToggle.setAttribute("aria-expanded", !genrePanel.hidden);
});

closeFilter.addEventListener("click", () => {
  genrePanel.hidden = true;
  filterToggle.setAttribute("aria-expanded", "false");
});

clearFilters.addEventListener("click", () => {
  document.querySelectorAll(".genre-options input").forEach((checkbox) => {
    checkbox.checked = false;
  });
});

// ========================================
// FETCH RELEASES FROM SUPABASE
// ========================================

fetch(`${url}/rest/v1/releases?select=*,tracks(*)`, {
  headers: {
    apikey: key,
  },
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not fetch releases from Supabase");
    }

    return response.json();
  })

  .then((data) => {
    // Store original release order.
    const defaultReleases = [...data];

    // Sort releases by date, newest first.
    data.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));

    // ========================================
    // RENDER RELEASE CARDS
    // ========================================

    function renderReleases(releases) {
      releaseGrid.innerHTML = "";

      releases.forEach((release) => {
        const releaseCard = document.createElement("article");
        releaseCard.classList.add("release-card");

        const coverUrl = `${url}/storage/v1/object/public/covers/${release.slug}.webp`;

        const preview = previews[release.slug];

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

            ${
              preview
                ? `
                  <div class="release-player">
                    <button class="preview-play" type="button" aria-label="Play preview">
                      PREVIEW
                    </button>

                    <div class="preview-progress-container">
                      <div class="preview-progress"></div>
                    </div>

                    <span class="preview-time">0:00 / 1:00</span>
                  </div>
                `
                : ""
            }

            <a class="release-details" href="productdetails.html?slug=${encodeURIComponent(release.slug)}">
              VIEW RELEASE
            </a>
          </div>
        `;

        releaseGrid.appendChild(releaseCard);

        // Add player functionality if a preview exists.
        if (preview) {
          const playButton = releaseCard.querySelector(".preview-play");
          const progress = releaseCard.querySelector(".preview-progress");
          const time = releaseCard.querySelector(".preview-time");

          playButton.addEventListener("click", async () => {
            // Pause if this track is already playing.
            if (activeButton === playButton && !audio.paused) {
              audio.pause();
              playButton.textContent = "PREVIEW";
              playButton.setAttribute("aria-label", "Play preview");
              return;
            }

            // Reset the previous player.
            resetPlayer();

            // Set the new track.
            activeButton = playButton;
            activeProgress = progress;
            activeTime = time;

            audio.src = preview.url;
            audio.currentTime = 0;

            try {
              await audio.play();

              playButton.textContent = "PAUSE";
              playButton.setAttribute("aria-label", "Pause preview");
            } catch (error) {
              console.error("Could not play preview:", error);
              resetPlayer();
            }
          });
        }
      });
    }

    // Display newest releases by default.
    renderReleases(data);

    // ========================================
    // SORT RELEASES
    // ========================================

    sortFilter.addEventListener("change", () => {
      let sortedReleases = [];

      if (sortFilter.value === "newest") {
        sortedReleases = [...data].sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
      } else if (sortFilter.value === "oldest") {
        sortedReleases = [...data].sort((a, b) => new Date(a.release_date) - new Date(b.release_date));
      } else {
        sortedReleases = [...defaultReleases];
      }

      resetPlayer();
      renderReleases(sortedReleases);
    });
  })

  .catch((error) => {
    console.error("Error:", error);
    releaseGrid.textContent = "Releases could not be loaded.";
  });
