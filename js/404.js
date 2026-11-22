import {
    showTranslations
} from './core.js'

/* Ripristina tema, font e lingua salvati e applica le traduzioni al form. */

document.addEventListener("DOMContentLoaded", () => {

    const bodyData = document.body.dataset;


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

sessionStorage.setItem("preloaderSeen", "true");