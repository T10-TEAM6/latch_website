const url = "https://usbufthbnhlbzbokcisk.supabase.co";
const key = "sb_publishable_COMAXMULOr9c-nuwvfScww_1viBawbc";

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

fetch(`${url}/rest/v1/releases?slug=eq.${encodeURIComponent(slug)}&select=*,tracks(*)&tracks.order=position.asc`, {
  headers: {
    apikey: key,
  },
})
  .then((response) => response.json())
  .then((data) => {
    const release = data[0];

    document.querySelector("#release_title").textContent = release.title;
    document.querySelector("#release_artist").textContent = release.artist;
    document.querySelector("#release_cover").src = `${url}/storage/v1/object/public/covers/${release.slug}.webp`;

    if (release.bandcamp_embed_url) {
      document.querySelector("#release_player").src = release.bandcamp_embed_url;
      document.querySelector("#release_player").hidden = false;
    }

    if (release.vinyl_url) {
      document.querySelector("#vinyl_btn").href = release.vinyl_url;
      document.querySelector("#vinyl_btn").hidden = false;
    }

    if (release.digital_url) {
      document.querySelector("#bandcamp_btn").href = release.digital_url;
      document.querySelector("#bandcamp_btn").hidden = false;
    }

    const tracklist = document.querySelector("#release_tracks");

    release.tracks.forEach((track) => {
      tracklist.innerHTML += `
        <li class="track_item">
            <span class="track_number">${track.track_number}</span>
            <span class="track_title">${track.title}</span>
            </li>
            `;
    });
  })
  .catch((error) => console.error(error));
