
import {
    moveColor, showCurosrTurtle, addMovimentCursor, renderCursor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations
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

    showTranslations();
    moveColor();
    showCurosrTurtle();
    addMovimentCursor();
    renderCursor();
    initLogoBox();
    initTurtleLogo();
    initSelect();

    initThemeListener();
    initFontListener();
    initLanguageListener();
});


const wrapperSquare = document.querySelector(".wrapper-square");
const sqaureRotate = document.querySelector(".sqaure-rotate");
const html = document.documentElement;

if (html.classList.contains("preloading")) {



    let pageReady = document.readyState === "complete";
    let animationReady = false;
    let closing = false;

    const containerInner = document.querySelector(".container-inner");
    containerInner.classList.add("is-ready");

    const finishPreloader = () => {
        wrapperSquare.style.display = "none";
        html.classList.remove("preloading");

        containerInner.classList.add("is-visible");

        sessionStorage.setItem("preloaderSeen", "true");
    };

    const closeAnimation = () => {
        if (!pageReady || !animationReady || closing) return;

        closing = true;

        wrapperSquare.addEventListener("transitionend", (e) => {
            if (
                e.target !== wrapperSquare ||
                e.propertyName !== "opacity"
            ) return;

            finishPreloader();
        });

        wrapperSquare.classList.add("is-invisible");
    };

    window.addEventListener("load", () => {
        pageReady = true;
        closeAnimation();
    }, { once: true });

    sqaureRotate.addEventListener("animationend", (e) => {
        if (
            e.target !== sqaureRotate ||
            e.animationName !== "rotateSquare"
        ) return;

        animationReady = true;
        closeAnimation();
    });

    // Se il movimento ridotto viene attivato durante il caricamento,
    // chiude senza aspettare eventi di animazioni ormai disattivate.
    matchMedia("(prefers-reduced-motion: reduce)")
        .addEventListener("change", (e) => {
            if (e.matches) finishPreloader();
        });
}

