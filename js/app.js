const appContainer = document.querySelector(".app-container");
const turtleLog = document.getElementById("turtle-log");
const popup = document.getElementById("popup-message");
const logoBox = document.querySelector(".logo-box");
const containerInner = document.querySelector(".container-inner");
const settingsPanel = document.querySelector(".settings-panel");
const btnLang = document.querySelector(".btn-lang");
const FlagImgLang = btnLang.querySelector("img");
const btnTheme = document.querySelector(".btn-theme");
const btnFont = document.querySelector(".btn-font");
const imgTheme = document.querySelector(".btn-theme > img");
const dataTranslations = document.querySelectorAll("[data-i18n-html]");
const language = document.getElementById("language");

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

/* Funzione Generale contiene i salvataggi chiama 
la funzione di traduzione(showTranslations)
senza anche con value e lang non può stampare ,
 qui si chiama anche la funzione di moviemnto dei colori  */

document.addEventListener("DOMContentLoaded", () => {

    const saveLightMode = JSON.parse(localStorage.getItem("lightMode"));
    const saveDarkMode = JSON.parse(localStorage.getItem("darkMode"));
    const saveFont = localStorage.getItem("font");
    const saveLang = localStorage.getItem("language");

    const bodyData = document.body.dataset;


    if (saveFont) {
        bodyData.font = saveFont;
    }

    if (saveLightMode) {
        bodyData.theme = saveLightMode.theme;
        imgTheme.src = saveLightMode.src;
    } else {
        bodyData.theme = saveDarkMode.theme;
        imgTheme.src = saveDarkMode.src;
    }

    if (saveLang) {
        bodyData.lang = saveLang;
        language.value = saveLang;
    }

    showTranslations();
    moveColor();
})


/* Funzione che fa muovere il colore 
chiamta al avvio della pagina */
const moveColor = () => {
    const height = appContainer.offsetHeight;
    const width = appContainer.offsetWidth;

    setInterval(() => {
        const moveGradientX = Math.round(Math.random() * width);
        const moveGradientY = Math.round(Math.random() * height);
        appContainer.style.setProperty("--mouveX", moveGradientX + "px");
        appContainer.style.setProperty("--mouveY", moveGradientY + "px");

        randomColor();

    }, 5000)

}

/* Funzione per decidere quali colori prendere dall array */
const randomColor = () => {
    const bodyMode = document.body.dataset.theme;

    const colorLight = Math.floor(Math.random() * colorsLightMode.length);
    const colorDark = Math.floor(Math.random() * colorsDarkMode.length);

    if (bodyMode === "light") {
        appContainer.style.setProperty("--base-color", colorsLightMode[colorLight]);

    } else {
        appContainer.style.setProperty("--base-color", colorsDarkMode[colorDark]);
    }

}



/* Funzione che cambia il colore del tema e le rispettive icone 
al suo interno viene chiamta anche saveAll() che salva lo
stato del body.theme */
const showTheme = () => {

    const bodyTheme = document.body.dataset;

    if (bodyTheme.theme === "dark") {
        bodyTheme.theme = "light";
        imgTheme.setAttribute("src", "img/moon-1-svgrepo-com.svg");
        saveAll();
        return;
    }

    bodyTheme.theme = "dark";
    imgTheme.setAttribute("src", "img/sun-1-svgrepo-com.svg");
    saveAll();
}

btnTheme.addEventListener("click", showTheme);


/* funzione che cambia il font al suo interno 
viene chiamta saveAll() che salva lo stato del body.font */
const changeFont = () => {

    const bodyFont = document.body.dataset

    if (bodyFont.font === "Montserrat") {
        bodyFont.font = "Indie";
        saveAll()
        return;
    }

    bodyFont.font = "Montserrat";
    saveAll();

}

btnFont.addEventListener("click", changeFont);

/* funzione che gestice tutti i salvataggi 
si occupa di salvare i vari stati del body
dentro le altre funzioni una volta scelti, e poi
li salva per portarli al avvio del DOM ,l'unica
eccezione e light e dark che salvano un oggetto
per questione che hanno anche l'img, font e lingua
non hanno bisogno di condizioni perché lo stato del body
viene già scelto nelle loro rispettive funzioni */

const saveAll = () => {

    const bodyData = document.body.dataset;

    localStorage.setItem("font", bodyData.font);

    localStorage.setItem("language", bodyData.lang);

    const themeLight = {
        theme: "light",
        src: "img/moon-1-svgrepo-com.svg"
    }

    const themeDark = {
        theme: "dark",
        src: "img/sun-1-svgrepo-com.svg"
    }

    if (bodyData.theme === "light") {
        localStorage.setItem("lightMode", JSON.stringify(themeLight));
        localStorage.removeItem("darkMode");

    } else {
        localStorage.setItem("darkMode", JSON.stringify(themeDark));
        localStorage.removeItem("lightMode");
    }

}




/* Funzione per visualizzare il popup alla fine 
della navigazione del logo */

logoBox.addEventListener("animationend", () => {
    popup.classList.add("message-visible");
})

/* Funzione che gestisce la sparizione della nav 
per fare spazio ad un altro contenuto */

turtleLog.addEventListener("click", () => {
    containerInner.classList.toggle("visibility");
})

/* funzione per l'apparizione della select */
btnLang.addEventListener("click", () => {
    settingsPanel.classList.toggle("choseLang");
})


/* Sezione Traduzioni  /*  

/* Oggetto con dentro tutte le traduzioni
le chiavi devono corrispondere al nome del data-* in html in modo
da poterci accedere correttamente  */

const translations = {
    it: {
        home: `HOME`,
        navProject: `PROGETTI`,
        navContacts: `CONTATTI`,
        mainBio: `Ciao, sono Andres, nato nel 1999 a Cuba e successivamente cresciuto in Italia. Trovo affascinante il
        mondo della programmazione perché mi permette di dare forma concreta ai miei pensieri.Attraverso il
        mio portfolio e i miei progetti, voglio condividere e dare vita alle mie idee.`,
        mainPopup: `clica per conoscermi meglio`,
        btnLang: `IT`,
        valueIt: `Italiano`,
        valueEng: `Inglese`,
        valueEsp: `Spagnolo`
    },
    eng: {
        home: `HOME`,
        navProject: `PROJECTS`,
        navContacts: `CONTACTS`,
        mainBio: `Hello, I'm Andres, born in Cuba in 1999 and later raised in Italy. I find the world of programming 
        fascinating because it allows me to bring my ideas to life. Through my portfolio and my projects, I want to share
         and bring my ideas to life.`,
        mainPopup: `Click to get to know me better`,
        btnLang: `EN`,
        valueIt: `Italian`,
        valueEng: `English`,
        valueEsp: `Spanish`
    },
    esp: {
        home: `INIZIO`,
        navProject: `PROYECTOS`,
        navContacts: `CONTACTOS`,

        mainBio: `Hola, soy Andres, nací en Cuba en 1999 y posteriormente crecí en Italia. Encuentro fascinante el mundo 
    de la programación porque me permite dar forma concreta a mis pensamientos. A través de mi portafolio y mis proyectos, 
    quiero compartir y dar vida a mis ideas.`,
        mainPopup: `Haz clic para conocerme mejor`,
        btnLang: `ES`,
        valueIt: `Italiano`,
        valueEng: `Ingles`,
        valueEsp: `Español`
    }
}

/* funzione che decide che lingua tradurre
usa un foreach per ciclare tutti i data-*
poi poi accede al oggetto tramite lang che quivale a
it eng esp e key che ci rida i nomi dei data-*
che essendo uguali alle chiavi gli mecha e si può
stampare controllo acnhe del html xk textContent riscrive
ciò che è dentro per ciò ho separto usando degli span in html.
anche qui viene chiamta saveAll() in modo da avere
lo stato del body.lang*/

const showTranslations = () => {

    const bodyLang = document.body.dataset;

    const lang = language.value;

    dataTranslations.forEach(ts => {

        const key = ts.dataset.i18nHtml;

        if (lang) {
            bodyLang.lang = lang;
            const traduct = translations[lang][key];
            ts.textContent = traduct;
        }
    })


    saveAll();
}

language.addEventListener("change", showTranslations);



