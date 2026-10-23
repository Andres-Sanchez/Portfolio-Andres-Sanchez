import {
    moveColor, showCurosrTurtle, addMovimentCursor, renderCursor, initLogoBox,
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

const faqInner = document.querySelector(".faq-inner");
const h3Faq = faqInner.querySelectorAll("h3");

const options = {
    root: faqInner,
    threshold: 0.5
}


const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("add-line");
        } else {
            entry.target.classList.remove("add-line");
        }
    })
}, options);





h3Faq.forEach(h3 => {
    observer.observe(h3);
})
