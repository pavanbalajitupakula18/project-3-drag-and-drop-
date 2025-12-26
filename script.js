
let cards = document.querySelectorAll(".card");
let boxes = document.querySelectorAll(".box");


for (let card of cards) {
    card.addEventListener("dragstart", dragstart1);
    card.addEventListener("dragend", dragend1);
}


for (let box of boxes) {
    box.addEventListener("dragover", dragover1);
    box.addEventListener("dragenter", dragenter1);
    box.addEventListener("dragleave", dragleave1);
    box.addEventListener("drop", dragdrop1);
}

function dragstart1(e) {
    e.dataTransfer.setData("text/plain", this.id);
}

function dragend1() {
    console.log("drag ended");
}

function dragover1(e) {
    e.preventDefault();
}

function dragenter1(e) {
    e.preventDefault();
    this.classList.add("over");
}

function dragleave1(e) {
    this.classList.remove("over");
}

function dragdrop1(e) {
    e.preventDefault(); 
    let id = e.dataTransfer.getData("text/plain");
    let card = document.getElementById(id);
    this.appendChild(card);
    this.classList.remove("over");
}
