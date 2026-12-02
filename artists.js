async function getResponse() {
  let response = await fetch("artists.json");
  let content = await response.text();
  content = JSON.parse(content);
  console.log(content);
  let vstavka = document.getElementById("vstavka");
  let key;
  for (key in content) {
    vstavka.innerHTML += `
        <li class="artist-card d-flex flex-column m-2 p-3 border bg-body">
        <img class ="align-self-center" src="${content[key].img}">
        <h5 class="card-title mt-3">${content[key].title}</h5>
        <p class="card-text"> ${content[key].years}</p>
        <p class=card-text"> ${content[key].description}</p>
        </li>`;
  }
}
getResponse();
