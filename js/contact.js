import {
    initPreloader, moveColor, showCurosrTurtle, addMovimentCursor, renderCursor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations,
    isMobile
} from './core.js'

/* Ripristina tema, font e lingua salvati e inizializza le interazioni della pagina. */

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

    initPreloader();
    showTranslations();
    moveColor();
    showCurosrTurtle();
    addMovimentCursor();
    renderCursor();
    initLogoBox();
    initTurtleLogo();
    initSelect();
    isMobile();
    initThemeListener();
    initFontListener();
    initLanguageListener();
});

/* sezione Contatti*/

/*  preloader appaia solo quando la Home è la prima pagina visitata, 
basta segnare la sessione anche quando entri dalle altre pagine. */
sessionStorage.setItem("preloaderSeen", "true");



