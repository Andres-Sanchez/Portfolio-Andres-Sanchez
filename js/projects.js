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
    if (conta >= 1) {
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
    if (conta >= 1) {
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


let isReady = true;
let range = 1;
let rangeop = 90;

const verticalMove = () => {

    if (isReady) {
        range++;
        rangeop--;
        firstWave.style.setProperty("--move-tY", `${range}vh`);
        oppositeWave.style.setProperty("--move-topY", `${rangeop}vh`);



        if (range > 100 && rangeop < 1) {
            isReady = false;
            return;
        }
    } else {
        range--;
        rangeop++;
        firstWave.style.setProperty("--move-tY", `${range}vh`);
        oppositeWave.style.setProperty("--move-topY", `${rangeop}vh`);

        if (range < 1 && rangeop > 100) {
            isReady = true;

            return;
        }
    }

}


setInterval(() => {
    verticalMove();
}, 500)


/* Prova due bg mobile END */

/* prova n 3 */

const bgMoviment = document.querySelector(".bg-moviment");

let count = 50;
let countX = 0;
let countY = 0;
let isReadi = true;

setInterval(() => {

    bgMoviment.style.setProperty("--size", `${count}px`);

    if (isReadi) {
        countX = 5;
        countY = 5;
        bgMoviment.style.setProperty("--mx", `${countX}px`);
        bgMoviment.style.setProperty("--my", `${countY}px`);

        bgMoviment.style.setProperty("--color-bg1", "rgba(255, 255, 255, 0.788)");
        bgMoviment.style.setProperty("--color-bg2", "rgba(75, 74, 74, 0.75)");

        count++;
        if (count > 720) {
            isReadi = false;
            count = 0;

        }
    } else {
        countX = 350;
        countY = 600;
        bgMoviment.style.setProperty("--mx", `${countX}px`);
        bgMoviment.style.setProperty("--my", `${countY}px`);

        bgMoviment.style.setProperty("--color-bg1", "rgba(235, 232, 232, 1)");
        bgMoviment.style.setProperty("--color-bg2", "rgba(182, 182, 182, 1)");

        count++;
        if (count > 720) {
            isReadi = true;
            count = 0;

        }
    }

}, 0.5)
/* prova n 3 END*/

/* prova n 4 */

/* let bubbleX = 0;
let bubbleY = 0;

let isReadyBubble = true;
const bubbles = document.querySelectorAll(".bubble");

const bubbleMove = () => {


    bubbles.forEach((b) => {
        const bubbleOne = document.querySelector(".bubble.one");


        if (isReadyBubble) {
            b.style.setProperty("--bubble-positionX", `${bubbleX}px`);
            b.style.setProperty("--bubble-positionY", `${bubbleY}px`);
            bubbleX++;
            bubbleY++;
            if (bubbleX >= 280 && bubbleY >= 130) {
                isReadyBubble = false;
                bubbleX = 280;
                bubbleY = 130;
                return;
            }
        } else {
            b.style.setProperty("--bubble-positionX", `${bubbleX}px`);
            b.style.setProperty("--bubble-positionY", `${bubbleY}px`);
            bubbleX--;
            bubbleY--;
            if (bubbleX <= 0 && bubbleY <= -20) {
                isReadyBubble = true;
                bubbleX = 0;
                bubbleY = -20;
                return;
            }
        }

    });
}

setInterval(() => {
    bubbleMove();
}, 65) */
/* prova n 4 End*/