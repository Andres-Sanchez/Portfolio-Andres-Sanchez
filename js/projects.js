import {
    moveColor, showCurosrTurtle, addMovimentCursor, renderCursor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations, isMobile, MQ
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
    isMobile();
    initThemeListener();
    initFontListener();
    initLanguageListener();


});


/* prova  */





/* bg-dinamico */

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




/* onde doppie come bg  */

const bgMoviment = document.querySelector(".bg-moviment");

let count = 50;
let countX = 0;
let countY = 0;
let isReadi = true;
let lastTime = 0;
const speed = 150;


const animateBg = (timestamp) => {

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        lastTime = 0;
        return;
    }

    bgMoviment.style.setProperty("--size", `${count}px`);

    if (!lastTime) {
        lastTime = timestamp;
    }

    // Limita il tempo calcolato per evitare salti dopo una pausa. su un altra pagina
    //Math.min() prende il valore più piccolo se sono passati 10 secondi usa al massimo 50 millisecondi.
    /* Passano 16 ms → usa 16.
Passano 40 ms → usa 40.
Passano 5.000 ms, perché eri su un’altra scheda → usa solo 50. */
    const deltaTime = Math.min(timestamp - lastTime, 50);
    lastTime = timestamp;

    if (isReadi) {
        countX = 5;
        countY = 5;
        bgMoviment.style.setProperty("--mx", `${countX}px`);
        bgMoviment.style.setProperty("--my", `${countY}px`);

        bgMoviment.style.setProperty("--color-bg1", "rgb(255, 255, 255)");
        bgMoviment.style.setProperty("--color-bg2", "rgba(75, 74, 74, 0.75)");

        count += speed * (deltaTime / 1000);

        if (MQ.sm.matches) {
            if (count > 950) {
                isReadi = false;
                count = 0;

            }
        } else if (MQ.md.matches) {
            if (count > 1650) {
                isReadi = false;
                count = 0;

            }
        } else {

            if (count > 2050) {
                isReadi = false;
                count = 0;

            }
        }


    } else {
        if (MQ.sm.matches) {
            countX = 500;
            countY = 600;
        } else if (MQ.md.matches) {
            countX = 700;
            countY = 900;
        } else {
            countX = 1200;
            countY = 580;
        }
        bgMoviment.style.setProperty("--mx", `${countX}px`);
        bgMoviment.style.setProperty("--my", `${countY}px`);

        bgMoviment.style.setProperty("--color-bg1", "rgba(235, 232, 232, 1)");
        bgMoviment.style.setProperty("--color-bg2", "rgba(182, 182, 182, 1)");

        count += speed * (deltaTime / 1000);

        if (MQ.sm.matches) {
            if (count > 950) {
                isReadi = true;
                count = 0;

            }
        }
        else if (MQ.md.matches) {
            if (count > 1650) {
                isReadi = true;
                count = 0;

            }
        } else {
            if (count > 2050) {
                isReadi = true;
                count = 0;

            }
        }

    }

    requestAnimationFrame(animateBg);
}
requestAnimationFrame(animateBg);

/* onde doppie END*/

/* Collisione Bolle */

const bubbles = document.querySelectorAll(".bubble");

let isCheckingCollision = false;
const collisionState = new Map();

const whereBubbles = () => {


    for (let i = 0; i < bubbles.length; i++) {

        const bubbleA = bubbles[i];

        for (let j = i + 1; j < bubbles.length; j++) {

            const bubbleB = bubbles[j];
            const rectA = bubbleA.getBoundingClientRect();
            const rectB = bubbleB.getBoundingClientRect();

            /* trovo il centro della bolla cosi posso capire se i due raggi
    delle bolle sono abbastanza vicini da toccarsi */
            const centerAX = rectA.x + rectA.width / 2;
            const centerAY = rectA.y + rectA.height / 2;

            const centerBX = rectB.x + rectB.width / 2;
            const centerBY = rectB.y + rectB.height / 2;

            /* calcolo la distanza orizzontale e verticale tra le due bolle */
            const distX = centerAX - centerBX;
            const distY = centerAY - centerBY;


            /* distanza reale tra i due centri
            ci viene data da hypot il valore sopra non basta */
            const distance = Math.hypot(distX, distY)

            /* trovo il raggio della bolla che è meta della larghezza della bolla
    rappresenta la distanza minima tra i centri alla quale le due bolle si toccano.*/
            const radiusA = rectA.width / 2;
            const radiusB = rectB.width / 2;

            const isColliding = distance <= radiusA + radiusB;

            const pairKey = `${i}-${j}`;
            const wasColliding = collisionState.get(pairKey);


            if (isColliding && !wasColliding) {

                /* vogliamo sapere:
A che punto del translate() si trova veramente la bolla nel momento della collisione? */
                const styleA = getComputedStyle(bubbleA);
                const matrixA = new DOMMatrix(styleA.transform);



                const styleB = getComputedStyle(bubbleB);
                const matrixB = new DOMMatrix(styleB.transform);

                if (!bubbleA.classList.contains("rejecting")) {

                    bubbleA.style.setProperty("--collision-x", `${matrixA.m41}px`);
                    bubbleA.style.setProperty("--collision-y", `${matrixA.m42}px`);

                    bubbleA.classList.add("rejecting");

                    bubbleA.style.animation = "rejectSpace 4s ease forwards";
                }

                if (!bubbleB.classList.contains("rejecting")) {

                    bubbleB.style.setProperty("--collision-x", `${matrixB.m41}px`);
                    bubbleB.style.setProperty("--collision-y", `${matrixB.m42}px`);

                    bubbleB.classList.add("rejecting");

                    bubbleB.style.animation = "rejectSpace 4s ease forwards";
                }




            }

            collisionState.set(pairKey, isColliding);
        }
    }

}

bubbles.forEach((b => {
    b.addEventListener("animationend", (e) => {
        if (e.animationName === "rejectSpace") {
            b.style.animation = "";
            b.classList.remove("rejecting");
        }
    })
}))
const main = document.querySelector(".main")

const checkCollision = () => {
    /* fermo il loop quando la sezione è chiusa */
    if (!main.classList.contains("maindvh")) {
        isCheckingCollision = false;
        return;
    }

    whereBubbles();
    requestAnimationFrame(checkCollision);
};

window.addEventListener("projectsOpened", () => {

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    if (!isCheckingCollision) {
        isCheckingCollision = true;
        requestAnimationFrame(checkCollision);
    }

});

/* collisione bolle End*/
sessionStorage.setItem("preloaderSeen", "true");

