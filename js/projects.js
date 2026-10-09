import {
    moveColor, showCurosrTurtle, addMovimentCursor, renderCursor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations, isMobile, MQ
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


/* Creare una funzione Range per top e bottom delle waves il range va da 20 a  massimo 100 e poi 
torna fino a dov'era per ripetere il ciclo   */

/* Questa funzione rimane commentata xk penso 
che dia dei problemi alla visualizazione del render
un moviemnto alto basso , può creare problemi almeno su
desktop in caso la tenessi rimane solo per mobile */

/* 
let isReady = true;
let range = 1;
let rangeop = 90;

const verticalMove = () => {

    if (isReady) {
        range++;
        rangeop--;
        firstWave.style.setProperty("--move-tY", `${range}vh`);
        oppositeWave.style.setProperty("--move-topY", `${rangeop}vh`);



        if (range > 100 && rangeop < 1) {
            isReady = false;
            return;
        }
    } else {
        range--;
        rangeop++;
        firstWave.style.setProperty("--move-tY", `${range}vh`);
        oppositeWave.style.setProperty("--move-topY", `${rangeop}vh`);

        if (range < 1 && rangeop > 100) {
            isReady = true;

            return;
        }
    }

}


setInterval(() => {
    verticalMove();
}, 500)
 */

/* bg  END */

/* onde doppie come bg  */

const bgMoviment = document.querySelector(".bg-moviment");

let count = 50;
let countX = 0;
let countY = 0;
let isReadi = true;
let lastTime = 0;
const speed = 150;


const animateBg = (timestamp) => {

    bgMoviment.style.setProperty("--size", `${count}px`);

    if (!lastTime) {
        lastTime = timestamp;
    }

    const deltaTime = timestamp - lastTime;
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
        } if (MQ.md.matches) {
            if (count > 1650) {
                isReadi = false;
                count = 0;

            }
        } if (MQ.lg.matches) {
            if (count > 2050) {
                isReadi = false;
                count = 0;

            }
        }

    } else {
        if (MQ.sm.matches) {
            countX = 500;
            countY = 600;
        }
        if (MQ.md.matches) {
            countX = 700;
            countY = 900;
        }
        if (MQ.lg.matches) {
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
        if (MQ.md.matches) {
            if (count > 1650) {
                isReadi = true;
                count = 0;

            }
        } if (MQ.lg.matches) {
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


const checkCollision = () => {
    whereBubbles();

    requestAnimationFrame(checkCollision);
};

window.addEventListener("projectsOpened", () => {
    if (!isCheckingCollision) {
        isCheckingCollision = true;
        requestAnimationFrame(checkCollision);
    }

});

/* collisione bolle End*/

