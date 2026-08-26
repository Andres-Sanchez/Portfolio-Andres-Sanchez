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

let isOk = true;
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

main.addEventListener("mousemove", movimento);


/* Prova cerchio che segue il mouse END */




