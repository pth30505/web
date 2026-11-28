const clubs = [
    { name: "Robotics", room: "GUK201" },
    { name: "Debate", room: "GUK105" },
    { name: "Web Club", room: "GUK714" },
];
const list = document.getElementById("list");
function renderClubs(items) {
    list.innerHTML = "";
    for (const club of items) {
        const li = document.createElement("li");
        li.textContent = club.name + "-" + club.room;
        list.appendChild(li);
  }
}
renderClubs(clubs);
console.table(clubs);