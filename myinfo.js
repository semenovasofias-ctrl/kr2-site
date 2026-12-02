async function getResponse() {
  let response = await fetch("myinfo.json");
  let content = await response.text();
  content = JSON.parse(content);
  console.log(content);
  let program = document.getElementById("program");
  program.innerHTML = `
    <h3>${content.program.title}</h3>
    <p>${content.program.description}</p>
    <a href="${content.program.link}" target="_blank">Сайт образовательной программы</a>`;
  let vstavka = document.getElementById("vstavka");
  let key;
  for (key in content.people) {
    vstavka.innerHTML += `
        <li class="person-card d-flex flex-column m-2 p-3 border bg-body">
        <img class = "align-self-center" src="${content.people[key].img}">
        <h5 class="mt-3">${content.people[key].role}</h5>
        <p>${content.people[key].name}</p>
        <p>${content.people[key].email}</p>
        <p>
        <a href="${content.people[key].link}" target="_blank">${content.people[key].link_title}</a></p>
        <p><a href="${content.people[key].link2}" target="_blank">${content.people[key].link2_title}</a></p>
        </li>`;
  }
}
getResponse();
