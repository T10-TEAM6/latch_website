const url = "https://usbufthbnhlbzbokcisk.supabase.co";
const key = "sb_publishable_COMAXMULOr9c-nuwvfScww_1viBawbc";

//henter parameter fra url og benytter slug til at vide hvilken release der skal hentes fra supabase.
const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

// Fetch den valgte release fra supabase, og sorter tracks efter position ved hjælp af slug.
fetch(`${url}/rest/v1/releases?slug=eq.${encodeURIComponent(slug)}&select=*,tracks(*)&tracks.order=position.asc`, {
  headers: {
    apikey: key,
  },
})
  //konverter APIets svar til JavsScript data.
  .then((response) => response.json())
  .then((data) => {
    const release = data[0];

    //Vis tilen og kunstneren tilknyttet releasen.
    document.querySelector("#release_title").textContent = release.title;
    document.querySelector("#release_artist").textContent = release.artist;

    //Vis coverbilledet tilknyttet releasen
    document.querySelector("#release_cover").src = `${url}/storage/v1/object/public/covers/${release.slug}.webp`;

    //Hvis tilgængeligt, vis bandcamp embed player, til releasen.
    if (release.bandcamp_embed_url) {
      document.querySelector("#release_player").src = release.bandcamp_embed_url;
      document.querySelector("#release_player").hidden = false;
    }

    //Hvis tilgængeligt, vis Vinylknap.
    if (release.vinyl_url) {
      document.querySelector("#vinyl_btn").href = release.vinyl_url;
      document.querySelector("#vinyl_btn").hidden = false;
    }

    //Hvis tilgængeligt, vis bandcamp knap til digital release.
    if (release.digital_url) {
      document.querySelector("#bandcamp_btn").href = release.digital_url;
      document.querySelector("#bandcamp_btn").hidden = false;
    }

    //Vælger HTML element til tracklisten.
const tracklist = document.querySelector("#release_tracks");
const player = document.querySelector("#release_player");

release.tracks.forEach((track) => {
  const li = document.createElement("li");
  li.classList.add("track_item");

  li.innerHTML = `
    <span class="track_number">${track.track_number}</span>
    <span class="track_title">${track.title}</span>
  `;

  if (track.bandcamp_embed_url) {
    li.classList.add("playable");

    li.addEventListener("click", () => {
      player.src = track.bandcamp_embed_url;
      player.hidden = false;
    });
  }

  tracklist.appendChild(li);
});
  })

  //Viser fejl i browserens konsol.
  .catch((error) => console.error(error));
