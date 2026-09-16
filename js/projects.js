import {
    moveColor, initLogoBox,
    initTurtleLogo, initThemeListener, initFontListener,
    initSelect, initLanguageListener, showTranslations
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
    initLogoBox();
    initTurtleLogo();
    initSelect();

    initThemeListener();
    initFontListener();
    initLanguageListener();
    touchBubble();

});


/* prova  */

/* const projectProva = document.querySelector(".projectProva");
const cricleMouse = document.querySelector(".cricle-mouse");
const main = document.querySelector(".main")
const appContainer = document.querySelector(".app-container");
const containerInner = document.querySelector(".container-inner"); */
/* const espanzione = Math.floor(Math.random() * 100);
console.log(espanzione); */


/* Prova cerchio che segue il mouse pj 1 prova da tenere solo per il desktop?  */

/* let isOk = true;
let shadow = 0;
const shadowColor = ["rgb(176,176,176)", "rgb(144,144,144)", "rgb(88,88,88)", "rgb(48,48,48)"];

const movimento = (e) => {

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const shadowRandom = Math.floor(Math.random() * shadowColor.length);

    cricleMouse.style.setProperty("--mx", `${mouseX}px`);
    cricleMouse.style.setProperty("--my", `${mouseY}px`);

    cricleMouse.style.setProperty("--mx-circle", `${shadow}px`);

    if (isOk) {
        shadow++;
        if (shadow > 200) {
            cricleMouse.style.setProperty("--text-color", shadowColor[shadowRandom]);
            isOk = false;
            return;
        }
    } else {
        shadow--;
        if (shadow <= 0) {
            cricleMouse.style.setProperty("--text-color", shadowColor[shadowRandom]);
            isOk = true;
            return
        }
    }

}

main.addEventListener("mousemove", movimento); 


/* Prova cerchio che segue il mouse END */


/* Prova due bg mobile */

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


/* Creare una funzione Range per top e bottom il range va da 20 a  massimo 500 e poi 
torna fino a dov'era per ripetere il ciclo   */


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


/* Prova due bg mobile END */

/* prova n 3 */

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

        if (count > 950) {
            isReadi = false;
            count = 0;

        }
    } else {
        countX = 500;
        countY = 600;
        bgMoviment.style.setProperty("--mx", `${countX}px`);
        bgMoviment.style.setProperty("--my", `${countY}px`);

        bgMoviment.style.setProperty("--color-bg1", "rgba(235, 232, 232, 1)");
        bgMoviment.style.setProperty("--color-bg2", "rgba(182, 182, 182, 1)");

        count += speed * (deltaTime / 1000);
        if (count > 950) {
            isReadi = true;
            count = 0;

        }
    }

    requestAnimationFrame(animateBg);
}
requestAnimationFrame(animateBg);

/* prova n 3 END*/

/* prova n 4 */

const bubbles = document.querySelectorAll(".bubble");
/* const bubbleT = document.querySelector(".bubble.one");
const bubbleTw = document.querySelector(".bubble.two");
let wasColliding = true; */
let isCheckingCollision = false;
const collisionState = new Map();

const whereBubbles = () => {
    /*   const rect = bubbleT.getBoundingClientRect();
      const rect2 = bubbleTw.getBoundingClientRect(); */

    /*    i rappresenta la prima bolla della coppia. */
    for (let i = 0; i < bubbles.length; i++) {
        const bubbleA = bubbles[i];
        for (let j = i + 1; j < bubbles.length; j++) {
            const bubbleB = bubbles[j];
            const rectA = bubbleA.getBoundingClientRect();
            const rectB = bubbleB.getBoundingClientRect();

            const centerAX = rectA.x + rectA.width / 2;
            const centerAY = rectA.y + rectA.height / 2;

            const centerBX = rectB.x + rectB.width / 2;
            const centerBY = rectB.y + rectB.height / 2;

            const distX = centerAX - centerBX;
            const distY = centerAY - centerBY;

            const distance = Math.hypot(distX, distY)

            const radiusA = rectA.width / 2;
            const radiusB = rectB.width / 2;

            const isColliding = distance <= radiusA + radiusB;

            const pairKey = `${i}-${j}`;
            const wasColliding = collisionState.get(pairKey);

            /*    console.log({
                   coppia: pairKey,
                   larghezzaA: rectA.width,
                   larghezzaB: rectB.width,
                   distanza: distance,
                   sommaRaggi: radiusA + radiusB,
                   isColliding
               }); */

            if (isColliding && !wasColliding) {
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


    /* trovo il centro della bolla cosi posso capire se i due raggi
    delle bolle sono abbastanza vicini da toccarsi */
    /*   const centerOfBubblesX = rect.x + rect.width / 2;
      const centerOfBubblesY = rect.y + rect.height / 2;
  
      const centerOfBubbles2X = rect2.x + rect2.width / 2;
      const centerOfBubbles2Y = rect2.y + rect2.height / 2; */

    /* calcolo la distanza orizzontale e verticale tra le due bolle */
    /*    const distX = centerOfBubblesX - centerOfBubbles2X;
       const distY = centerOfBubblesY - centerOfBubbles2Y; */


    /* distanza reale tra i due centri
    ci viene data da hypot il valore sopra non basta */
    /*   const distance = Math.hypot(distX, distY) */

    /* trovo il raggio della bolla che è meta della larghezza della bolla
    rappresenta la distanza minima tra i centri alla quale le due bolle si toccano.*/
    /*  const radius = rect.width / 2;
     const radius2 = rect2.width / 2; */


    /*     const isColliding = distance <= radius + radius2; */




    /*     if (isColliding && !wasColliding) { */

    /* vogliamo sapere:
    A che punto del translate() si trova veramente la bolla nel momento della collisione? */
    /* const styleT = getComputedStyle(bubbleT);
 
    const matrixT = new DOMMatrix(styleT.transform);
 
 
 
    const styleTw = getComputedStyle(bubbleTw);
    const matrixTw = new DOMMatrix(styleTw.transform);
 
    bubbleT.style.setProperty("--collision-x", `${matrixT.m41}px`);
    bubbleT.style.setProperty("--collision-y", `${matrixT.m42}px`);
 
    bubbleTw.style.setProperty("--collision-x", `${matrixTw.m41}px`);
    bubbleTw.style.setProperty("--collision-y", `${matrixTw.m42}px`);
 
    bubbleT.style.animation = "rejectSpace 4s ease forwards";
    bubbleTw.style.animation = "rejectSpace 4s ease forwards"; */


    /*     } */
    /* 
    isColliding  → situazione ADESSO
    wasColliding → situazione PRIMA
    */

    /*     wasColliding = isColliding; */
    /* Salva la situazione attuale, perché al prossimo giro diventerà la situazione precedente. */


}

bubbles.forEach((b => {
    b.addEventListener("animationend", (e) => {
        if (e.animationName === "rejectSpace") {
            b.style.animation = "";
            b.classList.remove("rejecting");
        }
    })
}))

/* bubbleT.addEventListener("animationend", (e) => {
    if (e.animationName === "rejectSpace") {
        bubbleT.style.animation = "bubbleTopLeft 20s ease-in-out infinite";
    }
});
 
bubbleTw.addEventListener("animationend", (e) => {
    if (e.animationName === "rejectSpace") {
        bubbleTw.style.animation = "bubbleBottomLeft 24s ease-in-out infinite";
    }
}); */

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

/* prova n 4 End*/

/* prova n 5 Aggiungo il click sulla bolla  a mobile e tablet*/
const MQ = {
    sm: matchMedia('(max-width:528px)'),
    md: matchMedia('(max-width:768px)'),
    lg: matchMedia('(max-width:1280px)')
}

const touchBubble = () => {
    if (MQ.md.matches) {
        bubbles.forEach(bu => {
            bu.addEventListener("click", (e) => {
                const bubble = e.currentTarget;
                bubble.classList.toggle("hovered");

            })
        })
    }
}







/* prova n 5  END*/