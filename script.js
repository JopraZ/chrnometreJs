const display = document.getElementById("display");
const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");

let heures = 0;
let minutes = 0;
let secondes = 0;

let interval = null;

let enMarche = false;

let h = heures < 10 ? "0" + heures : heures;
let m = minutes < 10 ? "0" + minutes : minutes;
let s = secondes < 10 ? "0" + secondes : secondes;

display.textContent = `${h}:${m}:${s}`;

