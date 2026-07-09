import {
    moveColor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations
} from './core.js'




/* Funzione Generale contiene i salvataggi chiama 
la funzione di traduzione(showTranslations)
senza anche con value e lang non può stampare ,
 qui si chiama anche la funzione di moviemnto dei colori  */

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

/* sezione Contatti*/


const containerBoxContact = document.querySelector(".containerBoxContact");
const boxContatc = document.querySelectorAll(".boxContatc");
const contactsDescription = document.querySelectorAll(".contactsDescription");


boxContatc.forEach(boxC => {


    boxC.addEventListener("click", () => {
        const description = boxC.closest(".boxContatc");


        if (description.classList.contains("is-open")) {
            description.classList.remove("is-open");
        } else {
            description.classList.add("is-open");
        }


        boxContatc.forEach(box => {
            if (box !== description) {
                box.classList.remove("is-open");
            }
        })
    })


})