import {
    moveColor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations
} from './core.js'


document.addEventListener("DOMContentLoaded", () => {

    const bodyData = document.body.dataset;
    const imgTheme = document.querySelector(".btn-theme > img");
    const language = document.getElementById("language");

    const saveLightMode = JSON.parse(localStorage.getItem("lightMode"));
    const saveDarkMode = JSON.parse(localStorage.getItem("darkMode"));
    const saveFont = localStorage.getItem("font");
    const saveLang = localStorage.getItem("language");

    if (saveFont) {
        bodyData.font = saveFont;
    }

    if (saveLightMode) {
        bodyData.theme = saveLightMode.theme;
        imgTheme.src = saveLightMode.src;
    } else if (saveDarkMode) {
        bodyData.theme = saveDarkMode.theme;
        imgTheme.src = saveDarkMode.src;
    }

    if (saveLang) {
        bodyData.lang = saveLang;
        language.value = saveLang;
    }


    showTranslations();
    moveColor();
    initLogoBox();
    initTurtleLogo();
    initSelect();

    initThemeListener();
    initFontListener();
    initLanguageListener();


});


/* prova  */

const projectProva = document.querySelector(".projectProva");
const cricleMouse = document.querySelector(".cricle-mouse");
const main = document.querySelector(".main")
const appContainer = document.querySelector(".app-container");
const containerInner = document.querySelector(".container-inner");
/* const espanzione = Math.floor(Math.random() * 100);
console.log(espanzione); */


/* Prova cerchio che segue il mouse  */

/* let isOk = true;
let shadow = 0;
const shadowColor = ["rgb(176,176,176)", "rgb(144,144,144)", "rgb(88,88,88)", "rgb(48,48,48)"];

const movimento = (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const shadowRandom = Math.floor(Math.random() * shadowColor.length);

    cricleMouse.style.setProperty("--mx", `${mouseX}px`);
    cricleMouse.style.setProperty("--my", `${mouseY}px`);

    cricleMouse.style.setProperty("--mx-circle", `${shadow}px`);

    if (isOk) {
        shadow++;
        if (shadow > 200) {
            cricleMouse.style.setProperty("--text-color", shadowColor[shadowRandom]);
            isOk = false;
            return;
        }
    } else {
        shadow--;
        if (shadow <= 0) {
            cricleMouse.style.setProperty("--text-color", shadowColor[shadowRandom]);
            isOk = true;
            return
        }
    }

}

main.addEventListener("mousemove", movimento); */


/* Prova cerchio che segue il mouse END */


/* Prova due bg mobile */

const firstWave = document.querySelector(".first-wave");
const firstInner = document.querySelector(".first-inner");
const oppositeWave = document.querySelector(".opposite-wave");
const oppositeInner = document.querySelector(".opposite-inner");


const addCalss = () => {
    firstWave.classList.add("move");
    firstInner.classList.add("move2");

}


addCalss();

let conta = 0;

firstInner.addEventListener("animationiteration", () => {
    conta++;
    if (conta === 1) {
        oppositeWave.classList.add("opp-move");
        oppositeInner.classList.add("opp-move2");

        firstWave.classList.remove("move");
        firstInner.classList.remove("move2");
        conta--;


        return;
    }


})



oppositeInner.addEventListener("animationiteration", () => {
    conta++;
    if (conta === 1) {
        oppositeWave.classList.remove("opp-move");
        oppositeInner.classList.remove("opp-move2");

        firstWave.classList.add("move");
        firstInner.classList.add("move2");
        conta--;
        return;
    }
})


/* Creare una funzione Range per top e bottom il range va da 20 a  massimo 500 e poi 
torna fino a dov'era per ripetere il ciclo   */
/* Prova due bg mobile END*/

let isReady = true;
let range = 20;

const verticalMove = () => {

    if (isReady) {
        firstWave.style.top = `${range}px`;
        oppositeWave.style.bottom = `${range}px`;
        range++;


        if (range > 640)
            isReady = false;
        return;
    } else {
        firstWave.style.top = `${range}px`;
        oppositeWave.style.bottom = `${range}px`;
        range--;

        if (range <= 20) {
            isReady = true;
            return;
        }
    }

}


setInterval(() => {
    verticalMove();
}, 100)