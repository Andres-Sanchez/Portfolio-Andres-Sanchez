const appContainer = document.querySelector(".app-container");
const turtleLog = document.getElementById("turtle-log");
const popup = document.getElementById("popup-message");
const logoBox = document.querySelector(".logo-box");
const containerInner = document.querySelector(".container-inner");
const settingsPanel = document.querySelector(".settings-panel");
const btnLang = document.querySelector(".btn-lang");
const btnTheme = document.querySelector(".btn-theme");
const btnFont = document.querySelector(".btn-font");
const imgTheme = document.querySelector(".btn-theme > img");

let colorsLightMode = [


    `rgba(69,69,69,0.8)`,

    `#005A9C`,
    `#FEBE10`,
    `#B22222`,
    `#8B0000`,
    `#FF2400`,
    `#FF0090`,
    `#ADFF2F`,
    `#00BFFF`,
    `#3F00FF`,
    `#5A4FCF`,
    `#00FA9A`,
    `#66FF00`,
    `#800080`,
    `#720e9e`,
    `#EE82EE`,
    `#6050DC`,
    `#6F00FF`,
    `#00FFFF`,
    `#BD3039`,
    `#008080`,
    `#7FFFD4`,
    `#4D4DFF`
];

let colorsDarkMode = [
    `rgba(233,233,233,0.8)`,
    `rgba(211,211,211,0.9)`,
    `#E6E6FA`,
    `#D8BFD8`,
    `#F0E68C`,
    `#FFC72C`,
    `#FF4500`,
    `#7C0A02`,
    `#FF00FF`,
    `#87CEFA`,
    `#00CED1`,
    `#7CFC00`,
    `#32CD32`,
    `#DADD98`,
    `#FFFF00`,
    `#1E90FF`,
    `#568203`,
    `#733635`,
    `#679267`,
    `#4682B4`,
    `#452c63`,
    `#8F9779`,
    `#87A96B`,
    `#33006F`,
    `#B0C4DE`,
]

document.addEventListener("DOMContentLoaded", () => {

    moveColor();

})


const moveColor = () => {
    const heigth = appContainer.offsetHeight;
    const width = appContainer.offsetWidth;

    setInterval(() => {
        const moveGradientX = Math.round(Math.random() * width);
        const moveGradientY = Math.round(Math.random() * heigth);
        appContainer.style.setProperty("--mouveX", moveGradientX + "px");
        appContainer.style.setProperty("--mouveY", moveGradientY + "px");

        randomColor();

    }, 5000)

}

const randomColor = () => {
    const bodyMode = document.body.dataset.theme;

    const colorLight = Math.round(Math.random() * colorsLightMode.length);
    const colorDark = Math.round(Math.random() * colorsDarkMode.length);

    if (bodyMode === "light") {
        appContainer.style.setProperty("--base-color", colorsLightMode[colorLight]);

    } else {
        appContainer.style.setProperty("--base-color", colorsDarkMode[colorDark]);
    }

}

/* Variabile di controllo che gestisce i btn-theme/font */
let selectMode = null;

/* Funzione che cambia il colore di background */
const showTheme = () => {

    if (selectMode === "light") {
        document.body.dataset.theme = "light";
        imgTheme.setAttribute("src", "img/moon-1-svgrepo-com.svg");
        selectMode = null;
        return;
    }

    selectMode = "light";
    document.body.dataset.theme = "dark";
    imgTheme.setAttribute("src", "img/sun-1-svgrepo-com.svg");
}

btnTheme.addEventListener("click", showTheme);


/* funzione che cambia il font */
const changeFont = () => {

    if (selectMode === "Indie") {
        document.body.dataset.font = "Indie";
        selectMode = null;
        return;
    }

    document.body.dataset.font = "Montserrat";
    selectMode = "Indie";
}

btnFont.addEventListener("click", changeFont);


/* Funzione per visualizzare il popup alla fine 
della navigazione del logo */

logoBox.addEventListener("animationend", () => {
    popup.classList.add("message-visible");
})

/* Funzione che gestisce la sparizione dellla nav 
per fare spazio ad un altro contenuto */

turtleLog.addEventListener("click", () => {
    containerInner.classList.toggle("visibility");
})


btnLang.addEventListener("click", () => {
    settingsPanel.classList.toggle("choseLang");
})


/* Sezione Traduzioni */

const dataTranslations = document.querySelectorAll("[data-i18n-html]");
const bodyLang = document.body.dataset.lang;
console.log(bodyLang);

dataTranslations.forEach(ts => {
    console.log(ts);
})

const translations = {
    it: {
        headerProject: `PROGETTI"`,
        headerContatcs: `CONTATTI`,
        mainBio: `Ciao, sono Andres, nato nel 1999 a Cuba e successivamente cresciuto in Italia. Trovo affascinante il
        mondo della programmazione perché mi permette di dare forma concreta ai miei pensieri.Attraverso il
        mio portfolio e i miei progetti, voglio condividere e dare vita alle mie idee.`,
        mainPopup: `clica per conoscermi meglio`,
        valueIt: `Italiano`,
        valueEng: `Inglese`,
        valueEsp: `Spagnolo`
    },
    en: {
        headerProject: `PROJECTS`,
        headerContatcs: `CONTACTS`,
        mainBio: `Hello, I'm Andres, born in Cuba in 1999 and later raised in Italy. I find the world of programming 
        fascinating because it allows me to bring my ideas to life. Through my portfolio and my projects, I want to share
         and bring my ideas to life.`,
        mainPopup: `Click to get to know me better`,
        valueLang: `Italian`,
        valueEng: `English`,
        valueEsp: `Spanish`
    },
    esp: {
        headerProject: `PROYECTOS`,
        headerContatcs: `CONTACTOS`,

        mainBio: `Hola, soy Andres, nací en Cuba en 1999 y posteriormente crecí en Italia. Encuentro fascinante el mundo 
    de la programación porque me permite dar forma concreta a mis pensamientos. A través de mi portafolio y mis proyectos, 
    quiero compartir y dar vida a mis ideas.`,
        mainPopup: `Haz clic para conocerme mejor`,
        valueIt: `Italiano`,
        valueEng: `Ingles`,
        valueEsp: `Español`
    }
}

console.log(translations);