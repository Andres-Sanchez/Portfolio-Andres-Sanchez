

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
const outputSender = document.querySelector(".outputSender");
const outputObj = document.querySelector(".outputObj");
const choseFile = document.getElementById("chose-file");
const fileVisible = document.querySelector(".fileVisible");

const bodyMessage = document.getElementById("bodyMessage");
const outputSend = document.querySelector(".outputSend");
const btnReset = document.querySelector(".btn-reset");

btnReset.addEventListener("click", () => {
    form.reset();
})

choseFile.addEventListener("input", () => {



    for (const file of choseFile.files) {

        let size = file.size < 1000 ? file.size : `${Math.round(file.size / 1000)}KB`;

        fileVisible.innerHTML += `<p>${file.name + "   " + `(` + size + `)`}<span class="fa-solid fa-x"></span></p>`;

    }

    const closeX = document.querySelectorAll(".fileVisible p span");

    closeX.forEach(x => {

        x.addEventListener("click", () => {
            console.log(choseFile.value);
            const removeFile = x.closest(".fileVisible p");
            removeFile.remove();

        })


    })

})



const okForm = () => {

    try {

        let confirmEmail = false;
        let confirmObj = false;
        addressee.value = "hello@andressdev.com";
        const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const inputEmail = sender.value.trim();
        const inputObj = object.value;

        if (inputEmail === "" || !okEmail.test(inputEmail)) {
            outputSender.classList.add("visibleMessage-err");
        } else {
            outputSender.classList.remove("visibleMessage-err");
            confirmEmail = true;
        }

        if (inputObj === "") {
            outputObj.classList.add("visibleMessage-err");
        } else {
            outputObj.classList.remove("visibleMessage-err");
            confirmObj = true;
        }
        return confirmEmail && confirmObj;

    } catch (err) {
        console.log(err.stack)
    }

}


form.addEventListener("submit", (e) => {
    e.preventDefault();

    const valid = okForm();

    if (valid) {
        outputSend.classList.add("visibleMessage-success");
        sender.value = "";
        object.value = "";
        bodyMessage.value = "";
        setTimeout(() => {
            outputSend.classList.remove("visibleMessage-success");
        }, 3000)
    }
})

