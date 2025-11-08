const notes = document.getElementById("notes");
const createNote = document.getElementById("createNote");
let n = document.querySelectorAll(".input-Box");
function showNotes() {
  notes.innerHTML = localStorage.getItem("nn");
}
showNotes();
function updateStorage() {
  localStorage.setItem("nn", notes.innerHTML);
}
createNote.addEventListener("click", () => {
  let inputBox = document.createElement("p");
  let img = document.createElement("img");
  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");
  img.src = "images/delete.png";
  notes.appendChild(inputBox).appendChild(img);
});
notes.addEventListener("click", function (e) {
  if (e.target.tagName === IMG) {
    e.target.parentElement.remove();
    updateStorage();
  } else {
    nn = document.querySelectorAll(".input-box");
    nn.array.forEach((nt) => {
      nt.onkeyUp = function () {
        updateStorage();
      };
    });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.execCommand("insertLineBreak");
    event.preventDefault();
  }
});
