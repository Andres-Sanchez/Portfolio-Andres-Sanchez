

import {
    showTranslations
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
    } else if (saveDarkMode) {
        bodyData.theme = saveDarkMode.theme;
    }

    if (saveLang) {
        bodyData.lang = saveLang;
    }

    showTranslations();
});




/* Section Send Email */
const form = document.getElementById("form");
const addressee = document.getElementById("addressee");
const sender = document.getElementById("sender");
const object = document.getElementById("object");
const choseFile = document.getElementById("chose-file");
const bodyMessage = document.getElementById("bodyMessage");

const okForm = () => {

    addressee.value = "hello@andressdev.com";
    const okEmail = /^\S+@\S+\.\S+$/;

    if (sender.trim() === "") {

    }

    console.log(addressee);


}

form.addEventListener("submit", (e) => {
    e.preventDefault();

})

