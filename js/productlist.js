const url = "https://usbufthbnhlbzbokcisk.supabase.co";
const key = "sb_publishable_COMAXMULOr9c-nuwvfScww_1viBawbc";

fetch(`${url}/rest/v1/releases?select=*,tracks(*)`, {
  headers: {
    apikey: key,
  },
})
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
