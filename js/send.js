import {
    showTranslations,
    translate
} from './core.js';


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




/* Section Send Email */
const form = document.getElementById("form");
const addressee = document.getElementById("addressee");
const sender = document.getElementById("sender");
const object = document.getElementById("object");
const outputSender = document.querySelector(".outputSender");
const outputObj = document.querySelector(".outputObj");
const choseFile = document.getElementById("chose-file");

const attachFilesButton = document.getElementById("attach-files");

attachFilesButton.addEventListener("click", () => {
    choseFile.click();
});

const fileVisible = document.querySelector(".fileVisible");

const bodyMessage = document.getElementById("bodyMessage");
const outputBody = document.querySelector(".outputBody");
const outputSend = document.querySelector(".outputSend");


form.addEventListener("reset", () => {

    selectedFiles = [];

    fileVisible.textContent = "";

    outputSender.classList.remove("visibleMessage-err");
    outputObj.classList.remove("visibleMessage-err");
    outputSend.classList.remove("visibleMessage-success");
    outputBody.classList.remove("visibleMessage-err");

    sender.removeAttribute("aria-invalid");
    object.removeAttribute("aria-invalid");
    bodyMessage.removeAttribute("aria-invalid");
});


const MAX_FILES = 5;
const MAX_TOTAL_SIZE = 5 * 1024 * 1024;

let selectedFiles = [];

function renderFiles() {
    fileVisible.replaceChildren();

    const transfer = new DataTransfer();

    selectedFiles.forEach((file, index) => {
        transfer.items.add(file);

        const row = document.createElement("p");
        const label = document.createElement("span");
        const removeButton = document.createElement("button");

        label.textContent =
            `${file.name} (${Math.ceil(file.size / 1024)} KB)`;

        removeButton.type = "button";
        removeButton.textContent = "×";
        removeButton.setAttribute(
            "aria-label",
            `${translate("removeFile")} ${file.name}`
        );

        removeButton.addEventListener("click", () => {
            selectedFiles.splice(index, 1);
            renderFiles();
        });

        row.append(label, removeButton);
        fileVisible.append(row);
    });

    choseFile.files = transfer.files;
}

choseFile.addEventListener("change", () => {
    const nextFiles = [...selectedFiles];

    for (const file of choseFile.files) {
        const alreadySelected = nextFiles.some(existing =>
            existing.name === file.name &&
            existing.size === file.size &&
            existing.lastModified === file.lastModified
        );

        if (!alreadySelected) {
            nextFiles.push(file);
        }
    }

    const totalSize = nextFiles.reduce(
        (total, file) => total + file.size,
        0
    );

    if (nextFiles.length > MAX_FILES) {
        alert(translate("maxFilesError"));
    } else if (totalSize > MAX_TOTAL_SIZE) {
        alert(translate("maxSizeError"));
    } else {
        selectedFiles = nextFiles;
    }

    renderFiles();
});



const okForm = () => {

    try {

        let confirmEmail = false;
        let confirmObj = false;
        let confirmBody = false;
        addressee.value = "hello@andressdev.com";
        const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const inputEmail = sender.value.trim();
        const inputObj = object.value.trim();
        const inputBody = bodyMessage.value.trim();

        if (inputEmail === "" || !okEmail.test(inputEmail)) {
            outputSender.classList.add("visibleMessage-err");
        } else {
            outputSender.classList.remove("visibleMessage-err");
            confirmEmail = true;
        }

        if (inputObj === "") {
            outputObj.classList.add("visibleMessage-err");
            object.setAttribute("aria-invalid", "true");

        } else {
            outputObj.classList.remove("visibleMessage-err");
            object.removeAttribute("aria-invalid");
            confirmObj = true;
        }

        if (inputBody === "") {
            outputBody.classList.add("visibleMessage-err");
            bodyMessage.setAttribute("aria-invalid", "true");
        } else {
            outputBody.classList.remove("visibleMessage-err");
            bodyMessage.removeAttribute("aria-invalid");
            confirmBody = true;
        }
        /* Focus sul primo campo di errore trovato */
        if (!confirmEmail) {
            sender.focus();
        } else if (!confirmObj) {
            object.focus();
        } else if (!confirmBody) {
            bodyMessage.focus();
        }
        return confirmEmail && confirmObj && confirmBody;

    } catch (err) {
        console.log(err.stack)
    }

}

function fileToAttachment(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            const result = reader.result;

            if (typeof result !== "string" || !result.includes(",")) {
                reject(new Error(
                    `${translate("fileReadError")} ${file.name}`
                ));
                return;
            }

            resolve({
                name: file.name,
                content: result.slice(result.indexOf(",") + 1)
            });
        };

        reader.onerror = () => {
            reject(new Error(
                `${translate("fileReadError")} ${file.name}`
            ));
        };

        reader.onabort = () => {
            reject(new Error(
                `${translate("fileReadAborted")} ${file.name}`
            ));
        };

        reader.readAsDataURL(file);
    });
}

let invioInCorso = false;

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (invioInCorso) return;

    outputSend.classList.remove("visibleMessage-success");

    if (!okForm()) return;


    const turnstileToken = form.querySelector(
        '[name="cf-turnstile-response"]'
    )?.value;

    if (!turnstileToken) {
        alert(translate("antispamRequired"));
        return;
    }

    const submitButton = form.querySelector('[type="submit"]');
    const resetButton = form.querySelector('[type="reset"]');

    invioInCorso = true;
    submitButton.disabled = true;
    resetButton.disabled = true;
    form.setAttribute("aria-busy", "true");

    try {

        const filesToSend = [...selectedFiles];

        if (
            filesToSend.length > MAX_FILES ||
            filesToSend.reduce((total, file) => total + file.size, 0)
            > MAX_TOTAL_SIZE
        ) {
            throw new Error(translate("attachmentLimitsError"));
        }

        const attachments = await Promise.all(
            filesToSend.map(fileToAttachment)
        );

        const response = await fetch(
            "https://portfolio-contact.msalomon1919.workers.dev/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    sender: sender.value.trim(),
                    object: object.value.trim(),
                    bodyMessage: bodyMessage.value.trim(),
                    turnstileToken,
                    attachments
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error("Errore invio:", response.status, result.message);

            const errorKey = response.status === 429
                ? "rateLimitError"
                : "sendError";

            throw new Error(translate(errorKey));
        }

        form.reset();
        outputSend.classList.add("visibleMessage-success");

        setTimeout(() => {
            outputSend.classList.remove("visibleMessage-success");
        }, 5000);

    } catch (error) {
        alert(
            error.message === "Failed to fetch"
                ? translate("connectionError")
                : error.message
        );

    } finally {
        invioInCorso = false;
        submitButton.disabled = false;
        resetButton.disabled = false;
        form.removeAttribute("aria-busy");

        if (window.turnstile) {
            window.turnstile.reset();
        }
    }
});


/*  preloader appaia solo quando la Home è la prima pagina visitata, 
basta segnare la sessione anche quando entri dalle altre pagine. */
sessionStorage.setItem("preloaderSeen", "true");