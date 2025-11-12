const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

let heures = 0;
let minutes = 0;
let secondes = 0;

let interval = null;

let enMarche = false;

function mettreAJourAffichage(){
    let h = heures < 10 ? "0" + heures : heures;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = secondes < 10 ? "0" + secondes : secondes;

    display.textContent = `${h}:${m}:${s}`;
}

function demarrerChrono() {

    if (!enMarche) {
        enMarche = true;
        interval = setInterval(() => {
            secondes++;
            if (secondes === 60) {
                secondes = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                heures++;
            }
            mettreAJourAffichage()
        }, 1000);
    }
}
startBtn.addEventListener("click", demarrerChrono);

function pauseChrono() {
    clearInterval(interval);
    enMarche = false;
}

pauseBtn.addEventListener("click" , pauseChrono);

function resetChrono() {
    clearInterval(interval);
    enMarche = false;
    heures = 0;
    minutes = 0;
    secondes = 0;
    mettreAJourAffichage();
}

resetBtn.addEventListener("click" , resetChrono);