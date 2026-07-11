const appContainer = document.querySelector(".app-container");
const turtleLog = document.getElementById("turtle-log");
const containerInner = document.querySelector(".container-inner");
const popup = document.getElementById("popup-message");
const logoBox = document.querySelector(".logo-box");
const btnTheme = document.querySelector(".btn-theme");
const btnFont = document.querySelector(".btn-font");
const imgTheme = document.querySelector(".btn-theme > img");
const dataTranslations = document.querySelectorAll("[data-i18n-html]");
const settingsPanel = document.querySelector(".settings-panel");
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


const bodyData = document.body.dataset;




/* Funzione che fa muovere il colore 
chiamta al avvio della pagina */
export const moveColor = () => {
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

/* Funzione per decidere quali colori prendere dall array 
non serve export xk la funzione è chiamta da moveColor*/

const randomColor = () => {


    const colorLight = Math.floor(Math.random() * colorsLightMode.length);
    const colorDark = Math.floor(Math.random() * colorsDarkMode.length);

    if (bodyData.theme === "light") {
        appContainer.style.setProperty("--base-color", colorsLightMode[colorLight]);

    } else {
        appContainer.style.setProperty("--base-color", colorsDarkMode[colorDark]);
    }

}


/* Funzione per visualizzare il popup alla fine 
della navigazione del logo */

export const initLogoBox = () => {

    logoBox.addEventListener("animationend", () => {
        popup.classList.add("message-visible");
    })

}



/* Funzione che gestisce la sparizione della nav 
per fare spazio ad un altro contenuto */

const menuContatcs = document.querySelector(".menuContatcs");
const main = document.querySelector(".main")

export const initTurtleLogo = () => {

    if (!turtleLog) return;

    turtleLog.addEventListener("click", () => {
        containerInner.classList.toggle("visibility");

        if (containerInner.classList.contains("visibility")) {
            containerInner.classList.add("setting-gridArea");
        } else {
            containerInner.classList.remove("setting-gridArea");
        }
    })

}



/* Funzione che cambia il colore del tema e le rispettive icone 
al suo interno viene chiamta anche saveAll() che salva lo
stato del body.theme */

const showTheme = () => {



    if (bodyData.theme === "dark") {
        bodyData.theme = "light";
        imgTheme.setAttribute("src", "img/moon-1-svgrepo-com.svg");
        saveAll();
        return;
    }

    bodyData.theme = "dark";
    imgTheme.setAttribute("src", "img/sun-1-svgrepo-com.svg");
    saveAll();


}
/* esporto solo la chiamta */
export const initThemeListener = () => {
    btnTheme.addEventListener("click", showTheme);
}


/* funzione che cambia il font al suo interno 
viene chiamta saveAll() che salva lo stato del body.font */
const changeFont = () => {



    if (bodyData.font === "Montserrat") {
        bodyData.font = "Indie";
        saveAll()
        return;
    }

    bodyData.font = "Montserrat";
    saveAll();

}

/* esporto solo la chiamta */
export const initFontListener = () => {
    btnFont.addEventListener("click", changeFont);
}

/* funzione per l'apparizione della select */
export const initSelect = () => {

    const btnLang = document.querySelector(".btn-lang");

    if (!btnLang) return;

    btnLang.addEventListener("click", () => {
        settingsPanel.classList.toggle("choseLang");
    })
}



/* funzione che gestice tutti i salvataggi 
si occupa di salvare i vari stati del body
dentro le altre funzioni una volta scelti, e poi
li salva per portarli al avvio del DOM ,l'unica
eccezione e light e dark che salvano un oggetto
per questione che hanno anche l'img, font e lingua
non hanno bisogno di condizioni perché lo stato del body
viene già scelto nelle loro rispettive funzioni */

/*Non serve esportarla perché viene già chiamta dentro altre
funzioni   */

const saveAll = () => {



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
        Popup: `clica per conoscermi meglio`,
        PopupContacts: `Cliccami per vedere i contatti`,
        contactsDescriptionWatsapp: `Se desiderei un contatto diretto, per
         farmi qualche doamanda o richiesta clicca il
                                    link qua sotto.`,
        contactsDescriptionEmail: `Da qui puoi scrivermi un mail,
                                    ai link qua sotto, compilandola qui oppure
                                    direttamente alla tua casella di posta`,
        btnMail: `compila`,
        contactsDescriptionLinkedin: `Qui puoi dare un occhiata al mio profiolo Linkedin,
                                        e vedere le mie esperienze e i miei diplomi o qualifiche,
                                        al link Linkedin, oppure dare un occhaita al mio CV fatto
                                        da me.`,
        contactsDescriptionGit: `Qui puoi dare un occhiata ai miei progetti,
                                            al loro funzionamento, al mio modo di lavorare
                                            e di scrivere codice.`,
        contactsDescriptionInstagram: `      Se ti interessa che tipo di persona sono, i miei
                                            obbi e i miei interessi o semplicemnte il mio aspetto
                                            puoi visitare il mio profilo instagram.`,
        btnLang: `IT`,
        valueIt: `Italiano`,
        valueEng: `Inglese`,
        valueEsp: `Spagnolo`,
        legend: `Scrivimi la tua richiesta`,
        emailLabel: `Mittente`,
        senderErr: `Email non valida`,
        objLabel: `Oggetto`,
        objErr: `Senza un Oggetto il messagio può finire nelle spam`,
        btnForm: `Invia`,
        sendConfirm: `Messaggio inviato Correttamente`,
        btnBack: `Torna alla Home`
    },
    eng: {
        home: `HOME`,
        navProject: `PROJECTS`,
        navContacts: `CONTACTS`,
        mainBio: `Hello, I'm Andres, born in Cuba in 1999 and later raised in Italy. I find the world of programming 
        fascinating because it allows me to bring my ideas to life. Through my portfolio and my projects, I want to share
         and bring my ideas to life.`,
        Popup: `Click to get to know me better`,
        PopupContacts: `Click to see contacts`,
        contactsDescriptionWatsapp: `If you would like to get in touch directly to ask a question or make a request, click the link below.`,
        contactsDescriptionEmail: `From here you can write me an email, at the links below, by filling it out here or directly to your email`,
        btnMail: `fill out`,
        contactsDescriptionLinkedin: `Here you can take a look at my LinkedIn profile
                                        to see my experience and qualifications,
                                        via the LinkedIn link, or check out the CV I created
                                        myself.`,
        contactsDescriptionGit: `Here you can take a look at my projects,
                                            how they work, and my approach to work
                                            and writing code.`,
        contactsDescriptionInstagram: `If you're interested in the kind of person I am, my hobbies and interests, or 
        simply what I look like, you can visit my Instagram profile.`,
        btnLang: `EN`,
        valueIt: `Italian`,
        valueEng: `English`,
        valueEsp: `Spanish`,
        legend: `Write me your request`,
        emailLabel: `Sender`,
        senderErr: `Invalid email`,
        objLabel: `Object`,
        objErr: `Without a subject line, the message may end up in the spam folder`,
        btnForm: `Send`,
        sendConfirm: `Message sent successfully`,
        btnBack: `Back to Home`
    },
    esp: {
        home: `INIZIO`,
        navProject: `PROYECTOS`,
        navContacts: `CONTACTOS`,
        mainBio: `Hola, soy Andres, nací en Cuba en 1999 y posteriormente crecí en Italia. Encuentro fascinante el mundo 
    de la programación porque me permite dar forma concreta a mis pensamientos. A través de mi portafolio y mis proyectos, 
    quiero compartir y dar vida a mis ideas.`,
        Popup: `Haz clic para conocerme mejor`,
        PopupContacts: `Clicame para ver los contactos.`,
        contactsDescriptionWatsapp: `Si desea ponerse en contacto conmigo directamente 
                            para responder a su pregunta o solicitud, haga clic en el enlace que aparece a continuación.`,
        contactsDescriptionEmail: `Desde aquí puedes escribirme un correo electrónico, a través de los enlaces que aparecen más abajo,
         rellenando el formulario aquí o directamente a tu correo.`,
        btnMail: `llenar`,
        contactsDescriptionLinkedin: `Aquí puedes consultar mi perfil de LinkedIn
                                        para ver mi experiencia y cualificaciones,
                                        a través del enlace a LinkedIn, o revisar el CV que yo mismo
                                        elaboré.`,
        contactsDescriptionGit: `Aquí puedes echar un vistazo a mis proyectos,
a cómo funcionan y a mi enfoque de trabajo y de escritura de código.`,
        contactsDescriptionInstagram: `Si te interesa saber qué clase de persona soy, conocer mis aficiones e intereses o simplemente ver cómo soy físicamente,
         puedes visitar mi perfil de Instagram.`,
        btnLang: `ES`,
        valueIt: `Italiano`,
        valueEng: `Ingles`,
        valueEsp: `Español`,
        legend: `Escríbeme tu solicitud`,
        emailLabel: `Remitente`,
        senderErr: `Correo electrónico no válido`,
        objLabel: `Objeto`,
        objErr: `Sin asunto, el mensaje podría acabar en los zona spam`,
        btnForm: `Envia`,
        sendConfirm: `Mensaje enviado correctamente`,
        btnBack: `Vuelve al Inicio`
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

/* esporto entrambe xk ha più funzionalità applicare
traduzione e cambiare stati  */

export const showTranslations = () => {

    const lang = bodyData.lang;

    dataTranslations.forEach(ts => {

        const key = ts.dataset.i18nHtml;

        if (lang) {
            bodyData.lang = lang;
            const traduct = translations[lang][key];
            ts.textContent = traduct;
        }
    })


    saveAll();
}

export const initLanguageListener = () => {
    language.addEventListener("change", () => {
        bodyData.lang = language.value
        showTranslations();
    })
}

