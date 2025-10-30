const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");
const text = document.getElementById("text");

const color = prompt("Введите цвет").toLowerCase().trim();

if (color === "красный") {
    red.style.background = "red";
    text.innerText = "STOP";
} else if (color === "желтый") {
    yellow.style.background = "yellow";
    text.innerText = "WAIT";
} else if (color === "зеленый") {
    green.style.background = "green";
    text.innerText = "GO";
} else {
    text.innerText = "Ошибка! Введите: красный, желтый или зеленый";
}
