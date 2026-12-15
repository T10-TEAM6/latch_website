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
  })
  .catch((error) => console.error(error));
