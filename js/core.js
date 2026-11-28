

const appContainer = document.querySelector(".app-container");

const containerInner = document.querySelector(".container-inner");
const popup = document.getElementById("popup-message");
const logoBox = document.querySelector(".logo-box");
const btnTheme = document.querySelector(".btn-theme");
const btnFont = document.querySelector(".btn-font");
const imgTheme = document.querySelector(".btn-theme > img");
const dataTranslations = document.querySelectorAll("[data-i18n-html]");
const settingsPanel = document.querySelector(".settings-panel");
const language = document.getElementById("language");

const turtleCursor = document.getElementById("turtle-cursor");
const containerCursor = document.querySelector(".container-cursor-img")



const wrapperSquare = document.querySelector(".wrapper-square");
const sqaureRotate = document.querySelector(".sqaure-rotate");
const html = document.documentElement;

export const initPreloader = () => {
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

}

export const MQ = {
    sm: matchMedia('(max-width:528px)'),
    md: matchMedia('(max-width:1022px)'),
    lg: matchMedia('(min-width:1023px)')
}


export const showCurosrTurtle = () => {
    if (MQ.lg.matches) {
        containerCursor.style.display = "inline-block";
    }
}


export const addMovimentCursor = () => {
    containerCursor.addEventListener("click", () => {
        containerCursor.classList.toggle("cursor-move");
    })
}

let mouseX = 0;
let mouseY = 0;
let turtleX = 0;
let turtleY = 0;
let currentAngle = 0;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const speed = 0.1; // Fluidità dello spostamento vale un 10% 
const rotationSpeed = 0.15; // Fluidità della rotazione

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

export const renderCursor = () => {
    if (containerCursor.classList.contains("cursor-move") &&
        !reducedMotion.matches) {
        // 1. Calcola lo spostamento fluido (Lerp)
        /* troviamo quanto manca alla tartaruga per raggiungere il mouse:
        la tartaruga si avvicina progressivamnete al mouse */
        turtleX += (mouseX - turtleX) * speed;
        turtleY += (mouseY - turtleY) * speed;

        // 2. Calcola la distanza/velocità vettoriale attuale
        // ci dice quanto separa attualmente la tartaruga dal mouse sui due assi.
        /* Questi due valori insieme vx/vy descrivono anche la direzione verso c
        ui la tartaruga deve andare. */
        const vx = mouseX - turtleX;
        const vy = mouseY - turtleY;

        const distance = Math.sqrt(vx * vx + vy * vy);

        // 3. Calcola l'angolo verso cui si sta muovendo il mouse
        // Aggiungiamo 90 gradi (Math.PI / 2) perché la freccia di testo di base guarda in alto (0° in matematica è a destra)
        // Se mouse e tartaruga distano più di 1 pixel, aggiorna la direzione verso cui guarda la tartaruga.
        if (distance > 1) {
            /* Angolo verso cui dovrebbe ruotare */
            const targetAngle = Math.atan2(vy, vx) + Math.PI / 2;

            // Gestione del passaggio fluido dell'angolo per evitare scatti a 360 gradi
            //quanto manca dall'angolo attuale all'angolo desiderato. diff = differenza 
            // tra angolo desiderato e angolo attuale.
            let diff = targetAngle - currentAngle;
            /* Se la differenza supera -180°, correggila aggiungendo un giro completo. */
            while (diff < -Math.PI) diff += Math.PI * 2;
            // Se supera + 180°, correggila sottraendo un giro completo.
            while (diff > Math.PI) diff -= Math.PI * 2;

            currentAngle += diff * rotationSpeed;
        }

        // 4. Converte l'angolo in gradi per il CSS
        const angleDegrees = currentAngle * (180 / Math.PI);

        // 5. Applica movimento e rotazione insieme
        // Nota: l'ordine dei transform è fondamentale! Prima sposti, poi ruoti.
        turtleCursor.style.transform = `translate3d(${turtleX}px, ${turtleY}px, 0) translate(-50%, -50%) rotate(${angleDegrees}deg)`;
    } else {
        turtleCursor.style.transform = `translate(var(--mx-cursor), var(--my-cursor))`;
    }
    requestAnimationFrame(renderCursor);

}





/* Prova cerchio che segue il mouse END */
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


    setInterval(() => {
        const height = appContainer.offsetHeight;
        const width = appContainer.offsetWidth;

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

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        popup.classList.add("message-visible");


        setTimeout(() => {
            popup.classList.remove("message-visible");
        }, 4000);
    }

    logoBox.addEventListener("animationend", (e) => {
        if (e.target === logoBox && e.animationName === "swim") {
            popup.classList.add("message-visible");
        }
    })

}



/* Funzione che gestisce la sparizione della nav 
per fare spazio ad un altro contenuto */

const turtleButton = document.getElementById("turtle-button");
const menuContatcs = document.querySelector(".menuContatcs");
const main = document.querySelector(".main")

const page = window.location.pathname;

export const initTurtleLogo = () => {

    if (!turtleButton) return;



    turtleButton.addEventListener("click", () => {

        containerInner.classList.toggle("visibility");
        main.classList.toggle("maindvh");

        if (containerInner.classList.contains("visibility")) {
            containerInner.classList.add("setting-gridArea");

        } else {
            containerInner.classList.remove("setting-gridArea");
        }

        if (page.includes("contacts") || page.endsWith("/index.html") || page === "/") {
            logoBox.classList.toggle("contact-section")
        }

        /* component di faq */
        if (page.includes("faq")) {
            logoBox.classList.toggle("faq-section");
        }

        /* component di projects */
        if (page.includes("projects")) {
            logoBox.classList.toggle("project-section")
            window.dispatchEvent(new Event("projectsOpened"));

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
        titleHeadProject: `Progetti | Andres Sanchez`,
        h1Project: `Progetti`,
        titleFaq: `Domande frequenti | Andres Sanchez`,
        h1Faq: `Faq`,
        titleContacts: `Contatti | Andres Sanchez`,
        h1contacts: `Contatti`,
        titileSend: `Invio Email | Andres Sanchez`,
        titleError: `Pagina non trovata | Andres Sanchez`,
        h1Error: `Questa pagina non è stata trovata`,
        failLinkMessage: `Il collegamento potrebbe essere cambiato oppure l’indirizzo non è
                    corretto.`,
        home: `HOME`,
        navProject: `PROGETTI`,
        navContacts: `CONTATTI`,
        service: `SERVIZI`,
        mainBio: `Ciao, sono Andres, sono nato nel 1999 a Cuba e sono cresciuto in Italia.

Trovo affascinante il mondo della programmazione perché mi permette di trasformare pensieri e idee in progetti concreti, creativi e accessibili a tutti.

Mi piace sperimentare, imparare nuove tecnologie e costruire soluzioni che siano semplici, funzionali e piacevoli da utilizzare. In ogni progetto cerco di metterci l’anima, lasciando emergere il mio stile, la mia creatività e una parte della mia personalità.

Attraverso questo portfolio voglio raccontare il mio percorso, mostrare ciò che ho realizzato e condividere il modo in cui trasformo un’idea iniziale in qualcosa di reale.

Ogni progetto rappresenta per me una nuova sfida e un’occasione per crescere, migliorare le mie competenze e realizzare soluzioni sempre più complete e personali.
`,
        Popup: `Clicca per conoscermi meglio`,
        PopupRojects: `Cliccami per vedere i progetti`,
        PopupContacts: `Cliccami per vedere i contatti`,
        PopupFaq: `Cliccami per vedere le FAQ`,
        contactsDescriptionWatsapp: `Se desideri un contatto diretto, per
         farmi qualche domanda o richiesta clicca il
                                    link qua sotto.`,
        contactsDescriptionEmail: `Da qui puoi scrivermi un'email,
                                    ai link qua sotto, compilandola qui oppure
                                    direttamente dalla tua casella di posta`,
        btnMail: `compila`,
        contactsDescriptionLinkedin: `Qui puoi dare un' occhiata al mio profilo LinkedIn,
                                        e vedere le mie esperienze e i miei diplomi o qualifiche,
                                        al link LinkedIn, oppure dare un'occhiata al mio CV fatto
                                        da me.`,
        contactsDescriptionGit: `Qui puoi dare un' occhiata ai miei progetti,
                                            al loro funzionamento, al mio modo di lavorare
                                            e di scrivere codice.`,
        contactsDescriptionInstagram: `      Se ti interessa che tipo di persona sono, i miei
                                            hobby e i miei interessi o semplicemente il mio aspetto
                                            puoi visitare il mio profilo Instagram.`,
        btnLang: `IT`,
        changeTheme: "Cambia tema",
        selectLanguage: "Seleziona lingua",
        valueIt: `Italiano`,
        valueEng: `Inglese`,
        valueEsp: `Spagnolo`,
        legend: `Scrivimi la tua richiesta`,
        emailLabel: `Mittente`,
        senderErr: `Email non valida`,
        objLabel: `Oggetto`,
        objErr: `Senza un oggetto, il messaggio può finire nello spam`,
        attachFiles: "Aggiungi allegati",
        bodyLabel: "Messaggio",
        bodyError: `Scrivi un messaggio`,
        btnForm: `Invia`,
        sendConfirm: `Messaggio inviato correttamente`,
        maxFilesError: "Puoi allegare al massimo 5 file.",
        maxSizeError: "Gli allegati possono pesare al massimo 5 MB in totale.",
        attachmentLimitsError: "Puoi inviare al massimo 5 file, per un totale di 5 MB.",
        removeFile: "Rimuovi",
        fileReadError: "Impossibile leggere il file:",
        fileReadAborted: "Lettura del file annullata:",
        antispamRequired: "Completa la verifica antispam prima di inviare.",
        sendError: "Invio non riuscito. Riprova.",
        connectionError: "Impossibile raggiungere il servizio. Controlla la connessione e riprova.",
        rateLimitError: "Hai effettuato troppi tentativi. Attendi un minuto e riprova.",
        resetForm: "Svuota modulo",
        btnBack: `Torna alla Home`,
        titleProject: `1. Che tipo di progetti realizzi?`,
        projecttxt: `Realizzo siti web, applicazioni web, landing page e template
                            con un design moderno,
                            responsive e orientato all'esperienza utente. Sviluppo soluzioni adatte
                            alla promozione di attività, alla vendita di prodotti o servizi e alla presentazione
                            di progetti personali o professionali. Mi occupo principalmente dello sviluppo
                            front-end, curando l'interfaccia,
                            il design e la fruibilità del sito. Offro inoltre il restyling di siti web esistenti,
                            migliorandone l'aspetto grafico, la struttura,
                            l'accessibilità e l'esperienza di navigazione, mantenendoli al passo con gli standard
                            moderni.`,
        titleTechnologies: `2. Quali tecnologie utilizzi?`,
        technologiesTxt: `Utilizzo tecnologie moderne per sviluppare interfacce
                            web performanti e responsive.
                            Lavoro principalmente con HTML5, CSS3, JavaScript, Git e GitHub, utilizzando Visual
                            Studio Code
                            come ambiente di sviluppo. Inoltre, utilizzo Bootstrap per velocizzare la realizzazione
                            di
                            interfacce responsive e sto ampliando le mie competenze con framework moderni come Vue.js e React.
                            Su richiesta, posso occuparmi anche della pubblicazione del progetto sulle
                            principali piattaforme di hosting e deployment, gestendo l'intero processo fino alla
                            messa online del sito.`,
        titleDevelopment: `3. Come si svolge il processo di sviluppo di un
                            progetto?`,
        developmentTxt: `Ogni progetto inizia con un confronto diretto per
                            comprendere gli obiettivi, le esigenze
                            e le aspettative del cliente. Dopo aver definito il progetto e concordato le tempistiche
                            di consegna, passo alla fase di pianificazione, progettando la struttura del sito, le
                            funzionalità, il design e l'esperienza utente. Successivamente realizzo uno schema
                            illustrativo del progetto, utile per visualizzare il risultato finale prima dello
                            sviluppo. Una volta approvata la progettazione, inizio lo sviluppo del sito, seguito da
                            una fase di test per verificare il corretto funzionamento e risolvere eventuali bug. Al
                            termine, il cliente può provare il progetto e fornire il proprio feedback. Dopo
                            l'approvazione finale, il sito viene pubblicato e, se richiesto, continuo a offrire
                            supporto e assistenza anche dopo la consegna.`,
        titleResponsive: `4. I siti web che realizzi sono responsive?`,
        ResponsiveTxt: `Sì. Ogni progetto viene sviluppato seguendo un approccio
                            Mobile First, progettando
                            inizialmente l'esperienza per smartphone e adattandola successivamente a tablet, desktop
                            e schermi di dimensioni maggiori. Ritengo che un sito web debba offrire un'esperienza di
                            navigazione ottimale su qualsiasi dispositivo, valorizzando ogni formato con layout e
                            funzionalità pensati per il contesto di utilizzo. Dedico inoltre particolare attenzione
                            all'accessibilità, cercando di rispettare le buone pratiche per rendere i contenuti
                            fruibili al maggior numero possibile di utenti. Ogni progetto viene sviluppato
                            utilizzando tecnologie moderne e compatibili con i principali browser, con un'attenzione
                            costante alle prestazioni, all'ottimizzazione del codice e all'organizzazione
                            dell'architettura del sito, così da garantire velocità, affidabilità e una navigazione
                            fluida.`,
        titleSupport: `5. Offri assistenza o modifiche dopo la consegna del
                            progetto?`,
        supportTxt: `Sì. Dopo la consegna del progetto continuo a offrire
                            assistenza per garantire il corretto
                            funzionamento del sito. Eventuali bug derivanti dal codice sviluppato da me vengono
                            corretti senza costi aggiuntivi. Se il cliente desidera apportare modifiche al design,
                            alla struttura, alle funzionalità o ai contenuti, gli interventi vengono concordati in
                            base alle richieste e possono prevedere un costo aggiuntivo, in funzione della
                            complessità del lavoro. Offro inoltre un servizio di manutenzione personalizzabile con
                            formule settimanali, mensili o annuali, ideale per mantenere il sito aggiornato,
                            ricevere supporto tecnico, consulenza e assistenza continuativa nel tempo. L'obiettivo è costruire una collaborazione duratura, offrendo supporto anche
                            dopo la pubblicazione del progetto.`,
        TitleCollaborations: `6. Accetti collaborazioni freelance o nuove
                            opportunità lavorative?`,
        CollaborationsTxt: `Sì. Sono sempre disponibile a valutare collaborazioni
                            freelance e nuove opportunità
                            professionali. Credo che lavorare insieme ad altri professionisti sia un'occasione di
                            crescita reciproca e un modo per sviluppare progetti innovativi e di qualità. Lavoro sia
                            da remoto che in presenza, in base alle esigenze del progetto e alla disponibilità. Sono
                            aperto anche a collaborazioni a lungo termine, purché gli obiettivi, le responsabilità e
                            le modalità di lavoro siano definiti con chiarezza fin dall'inizio. Valuto con interesse
                            anche opportunità all'interno di aziende di sviluppo web che mi permettano di continuare
                            a crescere professionalmente, acquisire nuove competenze e affrontare progetti sempre
                            più stimolanti.`,
        titleHowLong: `7. Quanto tempo richiede la realizzazione di un
                            progetto?`,
        HowLongTxt: `Le tempistiche variano in base alla complessità del progetto,
                            alle funzionalità richieste
                            e agli obiettivi concordati con il cliente. Durante la fase iniziale definiamo insieme
                            una stima realistica dei tempi di sviluppo e, quando sono presenti scadenze specifiche,
                            mi impegno a rispettarle. Per i progetti di dimensioni maggiori è possibile pianificare
                            un rilascio graduale, pubblicando una prima versione completamente funzionante e
                            continuando successivamente con l'implementazione di funzionalità aggiuntive. Progetti
                            più semplici, come landing page o template, possono invece richiedere da pochi giorni a
                            qualche settimana, anche in base al carico di lavoro del momento. In ogni caso, accetto
                            un nuovo progetto solo quando sono certo di poter garantire la qualità del lavoro e
                            rispettare i tempi concordati.`,
        titleContact: `8. Come posso contattarti?`,
        contactTxt: `Puoi contattarmi facilmente tramite la sezione Contatti del
                            portfolio. Troverai diverse
                            modalità per metterti in contatto con me, tra cui WhatsApp, un collegamento diretto per
                            inviare un'email dal tuo dispositivo e un modulo di contatto che ti permette di
                            scrivermi direttamente dal sito. Nella stessa sezione è disponibile anche il link al mio
                            profilo LinkedIn, dove puoi conoscere meglio il mio percorso e le mie esperienze.
                            Rispondo generalmente entro 24 ore e sono sempre disponibile a discutere nuove idee,
                            progetti, collaborazioni o opportunità professionali.`,
        seeProject: `Vedi progetto`
    },
    eng: {
        titleHeadProject: `Projects | Andres Sanchez`,
        h1Project: `Projects`,
        titleFaq: `Frequently Asked Questions | Andres Sanchez`,
        h1Faq: `Faq`,
        titleContacts: `Contacts | Andres Sanchez`,
        h1contacts: `Contacts`,
        titileSend: `Send Email | Andres Sanchez`,
        titleError: `Page not found | Andres Sanchez`,
        h1Error: `This page could not be found`,
        failLinkMessage: `The link may have changed, or the address may be incorrect.`,
        home: `HOME`,
        navProject: `PROJECTS`,
        navContacts: `CONTACTS`,
        service: `SERVICES`,
        mainBio: `Hi, I’m Andres. I was born in Cuba in 1999 and grew up in Italy.

I find the world of programming fascinating because it allows me to transform thoughts and ideas into real, creative projects that are accessible to everyone.

I enjoy experimenting, learning new technologies and building solutions that are simple, functional and enjoyable to use. I put my heart and soul into every project, allowing my style, creativity and personality to become part of what I create.

Through this portfolio, I want to share my journey, showcase my work and explain how I turn an initial idea into something real.

Every project represents a new challenge and an opportunity to grow, improve my skills and create increasingly complete and personal solutions.
`,
        Popup: `Click to get to know me better`,
        PopupRojects: `Click to see the projects`,
        PopupContacts: `Click to see contacts`,
        PopupFaq: `Click me to see the FAQ`,
        contactsDescriptionWatsapp: `If you would like to get in touch directly to ask a question or make a request, click the link below.`,
        contactsDescriptionEmail: `You can email me using the links below, either through the contact form or from your own email account.`,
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
        changeTheme: "Change theme",
        selectLanguage: "Select language",
        valueIt: `Italian`,
        valueEng: `English`,
        valueEsp: `Spanish`,
        legend: `Write me your request`,
        emailLabel: `Sender`,
        senderErr: `Invalid email`,
        objLabel: `Subject`,
        objErr: `Without a subject line, the message may end up in the spam folder`,
        attachFiles: "Add attachments",
        bodyLabel: "Message",
        bodyError: `Write a message`,
        btnForm: `Send`,
        sendConfirm: `Message sent successfully`,
        maxFilesError: "You can attach up to 5 files.",
        maxSizeError: "Attachments must not exceed 5 MB in total.",
        attachmentLimitsError: "You can send up to 5 files, totalling no more than 5 MB.",
        removeFile: "Remove",
        fileReadError: "Unable to read the file:",
        fileReadAborted: "File reading cancelled:",
        antispamRequired: "Complete the spam protection check before sending.",
        sendError: "Unable to send your message. Please try again.",
        connectionError: "Unable to reach the service. Check your connection and try again.",
        rateLimitError: "Too many attempts. Please wait a minute and try again.",
        resetForm: "Clear form",
        btnBack: `Back to Home`,
        titleProject: `1. What types of projects do you develop?`,
        projecttxt: `I develop websites, web applications, landing pages, and templates
         with a modern, responsive design focused on user experience. 
         My projects are designed to promote businesses, showcase brands,
          and present or sell products and services. I mainly specialize 
          in front-end development, creating intuitive interfaces with great 
          attention to design, usability, and accessibility. I also offer website redesign 
          services, improving the appearance, structure, accessibility, and overall user experience
           of existing websites while keeping them aligned with modern web standards.`,
        titleTechnologies: `2. Which technologies do you use?`,
        technologiesTxt: `I use modern technologies to build responsive and high-performance web interfaces.
         My primary stack includes HTML5, CSS3, JavaScript, Git, and GitHub, with Visual Studio Code
          as my development environment. I also work with Bootstrap to speed up responsive interface
           development and I'm currently expanding my skills with modern frameworks such as Vue.js and React.
            When requested, I can also manage the deployment process, publishing projects on the appropriate hosting platform.`,
        titleDevelopment: `3. What is your development process?`,
        developmentTxt: `Every project begins with a discussion to understand the client's goals, requirements, and expectations. 
        Once the scope and timeline have been defined, I move on to the planning phase, designing the website structure, 
        functionality, visual style, and user experience. I then create a visual project outline to provide a clear overview
         before development begins. After the planning stage is approved, I develop the project, followed by thorough testing 
         to identify and fix any issues. Once completed, the client can review the project and provide feedback before the final
          publication. If requested, I continue providing support even after the website has been delivered.`,
        titleResponsive: `4. Are your websites responsive?`,
        ResponsiveTxt: `Yes. Every project follows a Mobile First approach, starting with the smartphone experience before being 
        adapted to tablets, desktops, and larger screens. I believe a website should provide an excellent browsing experience on 
        every device, with layouts and features optimized for different screen sizes. I also pay close attention to accessibility, 
        following best practices to make my projects usable by as many people as possible. Each website is built using modern, 
        cross-browser compatible technologies while maintaining a strong focus on performance, clean architecture, and optimized code.`,
        titleSupport: `5. Do you offer support after project delivery?`,
        supportTxt: `Yes. I continue to provide support after delivery to ensure 
        the website works as expected. Any bugs directly related to my code are fixed free of charge.
         If the client requests changes to the design, structure, functionality, or content, those updates are evaluated 
         individually and may involve an additional cost depending on their complexity. I also offer flexible maintenance 
         plans on a weekly, monthly, or yearly basis, including technical support, consultancy, updates, and ongoing assistance.`,
        TitleCollaborations: `6. Are you available for freelance collaborations or job opportunities?`,
        CollaborationsTxt: `Yes. I'm always open to freelance collaborations and new professional opportunities. I believe working 
        with other professionals is a valuable way to grow, exchange ideas, and build innovative projects together. I work both remotely 
        and on-site depending on the project's requirements. I'm also interested in long-term collaborations, provided that goals, 
        responsibilities, and expectations are clearly defined from the beginning. In addition, I'm open to joining web development 
        teams where I can continue learning, improve my skills, and contribute to challenging projects.`,
        titleHowLong: `7. How long does a project take?`,
        HowLongTxt: `Project timelines depend on their complexity, required features, and agreed objectives. During the planning phase,
         I provide a realistic estimate based on the project's scope and always strive to meet agreed deadlines. For larger projects, 
         I can organize phased releases, delivering a fully functional first version while continuing to develop additional features afterward.
          Smaller projects, such as landing pages or templates, may take anywhere from a few days to a few weeks, depending on my current workload.
           I only accept new projects when I'm confident I can deliver high-quality work within the agreed timeframe.`,
        titleContact: `8. How can I contact you?`,
        contactTxt: `You can easily contact me through the Contact section 
        of my portfolio. There you'll find several ways to get in touch, 
        including WhatsApp, a direct email link, and a contact form that 
        allows you to send me a message directly from the website. 
        You'll also find a link to my LinkedIn profile if you'd like
         to learn more about my professional background. I usually reply within 24 hours
          and I'm always happy to discuss new ideas, projects, collaborations,
           or career opportunities.`,
        seeProject: `see project`
    },
    esp: {
        titleHeadProject: `Proyectos | Andres Sanchez`,
        h1Project: `Proyectos`,
        titleFaq: `Preguntas frecuentes | Andres Sanchez`,
        h1Faq: `Faq`,
        titleContacts: `Contactos | Andres Sanchez`,
        h1contacts: `Contactos`,
        titileSend: `Envío de correo | Andres Sanchez`,
        titleError: `Página no encontrada | Andres Sanchez`,
        h1Error: `No se ha encontrado esta página`,
        failLinkMessage: `Es posible que el enlace haya cambiado o que la dirección sea incorrecta.`,
        home: `HOME`,
        navProject: `PROYECTOS`,
        navContacts: `CONTACTOS`,
        service: `SERVICIOS`,
        mainBio: `Hola, soy Andres. Nací en Cuba en 1999 y crecí en Italia.

El mundo de la programación me parece fascinante porque me permite transformar pensamientos e ideas en proyectos concretos, creativos y accesibles para todos.

Me gusta experimentar, aprender nuevas tecnologías y construir soluciones que sean sencillas, funcionales y agradables de utilizar. En cada proyecto intento poner el alma, dejando que mi estilo, mi creatividad y una parte de mi personalidad formen parte de lo que creo.

A través de este portafolio quiero contar mi trayectoria, mostrar lo que he realizado y compartir la manera en la que transformo una idea inicial en algo real.

Cada proyecto representa para mí un nuevo desafío y una oportunidad para crecer, mejorar mis habilidades y crear soluciones cada vez más completas y personales.
`,
        Popup: `Clícame para conocerme mejor`,
        PopupRojects: `Clícame para ver los proyectos`,
        PopupContacts: `Clícame para ver los contactos.`,
        PopupFaq: `Clícame para ver las preguntas frecuentes.`,
        contactsDescriptionWatsapp: `Si desea ponerse en contacto conmigo directamente 
                            para hacerme una pregunta o una solicitud, Si deseas haz clicl en el enlace.`,
        contactsDescriptionEmail: `Desde aquí puedes escribirme un correo electrónico, a través de los enlaces que aparecen más abajo,
         rellenando el formulario aquí o directamente desde tu correo.`,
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
        changeTheme: "Cambiar tema",
        selectLanguage: "Seleccionar idioma",
        valueIt: `Italiano`,
        valueEng: `Inglés`,
        valueEsp: `Español`,
        legend: `Escríbeme tu solicitud`,
        emailLabel: `Remitente`,
        senderErr: `Correo electrónico no válido`,
        objLabel: `Asunto`,
        objErr: `Sin asunto, el mensaje podría acabar en la carpeta de spam`,
        attachFiles: "Añadir archivos adjuntos",
        bodyLabel: "Mensaje",
        bodyError: `Escribe un mensaje`,
        btnForm: `Envía`,
        sendConfirm: `Mensaje enviado correctamente`,
        maxFilesError: "Puedes adjuntar un máximo de 5 archivos.",
        maxSizeError: "Los archivos adjuntos no pueden superar los 5 MB en total.",
        attachmentLimitsError: "Puedes enviar un máximo de 5 archivos, con un total de hasta 5 MB.",
        removeFile: "Eliminar",
        fileReadError: "No se pudo leer el archivo:",
        fileReadAborted: "Lectura del archivo cancelada:",
        antispamRequired: "Completa la verificación antispam antes de enviar.",
        sendError: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
        connectionError: "No se pudo conectar con el servicio. Comprueba tu conexión e inténtalo de nuevo.",
        rateLimitError: "Has realizado demasiados intentos. Espera un minuto y vuelve a intentarlo.",
        resetForm: "Vaciar formulario",
        btnBack: `Vuelve al Inicio`,
        titleProject: `1. ¿Qué tipo de proyectos desarrollas?`,
        projecttxt: `Desarrollo sitios web, aplicaciones web, landing pages y plantillas con un diseño moderno,
         adaptable y centrado en la experiencia del usuario. 
         Mis proyectos están pensados para promocionar negocios, presentar marcas y mostrar 
         o vender productos y servicios. Me especializo principalmente
          en el desarrollo Front-End, cuidando la interfaz, el diseño, la usabilidad 
          y la accesibilidad. También realizo el rediseño de sitios web existentes,
           mejorando su apariencia, estructura, accesibilidad y experiencia de navegación,
            manteniéndolos actualizados con los estándares web modernos.`,
        titleTechnologies: `2. ¿Qué tecnologías utilizas?`,
        technologiesTxt: `Utilizo tecnologías modernas para desarrollar interfaces web rápidas
         y adaptables. Trabajo principalmente con HTML5, CSS3, JavaScript, Git y GitHub, 
         utilizando Visual Studio Code como entorno de desarrollo. También empleo Bootstrap
          para agilizar la creación de interfaces responsive y actualmente estoy ampliando 
          mis conocimientos con frameworks modernos como Vue.js y React. Cuando es necesario, 
          también puedo encargarme de la publicación del proyecto en la plataforma de hosting 
          más adecuada.`,
        titleDevelopment: `3. ¿Cómo es tu proceso de desarrollo?`,
        developmentTxt: `Cada proyecto comienza con una reunión para comprender los objetivos, 
        necesidades y expectativas del cliente. Una vez definidos el alcance y los plazos, 
        paso a la fase de planificación, diseñando la estructura del sitio, sus funcionalidades,
         el diseño visual y la experiencia de usuario. Después elaboro un esquema visual del proyecto
          para ofrecer una visión clara antes de comenzar el desarrollo. Una vez aprobada esta fase,
           desarrollo el proyecto y realizo diferentes pruebas para detectar y corregir posibles 
           errores. Al finalizar, el cliente puede revisar el proyecto y aportar su opinión antes 
           de la publicación definitiva. Si lo desea, también continúo ofreciendo soporte una vez 
           entregado el sitio web.`,
        titleResponsive: `4. ¿Los sitios web que desarrollas son responsive?`,
        ResponsiveTxt: `Sí. Todos mis proyectos siguen un enfoque Mobile First,
         comenzando por la versión para smartphones y adaptándose posteriormente a tablets,
          ordenadores y pantallas de mayor tamaño. Considero que un sitio web debe ofrecer 
          una excelente experiencia de navegación en cualquier dispositivo, adaptando el diseño
           y las funcionalidades según el contexto de uso. Además, presto especial atención 
           a la accesibilidad, siguiendo las mejores prácticas para que los contenidos 
           sean utilizables por el mayor número posible de personas. Todos mis proyectos
            se desarrollan utilizando tecnologías modernas, compatibles con los principales
             navegadores y optimizadas para ofrecer un alto rendimiento.`,
        titleSupport: `5. ¿Ofreces soporte después de entregar el proyecto?`,
        supportTxt: `Sí. Después de la entrega continúo ofreciendo soporte para garantizar 
        el correcto funcionamiento del sitio web. Los errores derivados directamente del código 
        desarrollado por mí se corrigen sin coste adicional. Si el cliente desea realizar cambios
         en el diseño, la estructura, las funcionalidades o el contenido, dichos cambios se valoran
          de forma individual y pueden tener un coste adicional según su complejidad. 
          También ofrezco planes de mantenimiento semanales, mensuales o anuales, que incluyen soporte técnico,
           asesoramiento, actualizaciones y asistencia continua.`,
        TitleCollaborations: `6. ¿Aceptas colaboraciones freelance o nuevas oportunidades laborales?`,
        CollaborationsTxt: `Sí. Siempre estoy abierto a colaboraciones freelance y nuevas oportunidades
         profesionales. Creo que trabajar junto a otros profesionales es una excelente forma de crecer,
          intercambiar conocimientos y desarrollar proyectos innovadores. Trabajo tanto en remoto
           como de forma presencial, según las necesidades del proyecto. También estoy interesado
            en colaboraciones a largo plazo, siempre que los objetivos, responsabilidades y condiciones
             de trabajo estén claramente definidos desde el principio. Además, estoy abierto a incorporarme a
              equipos de desarrollo web donde pueda seguir aprendiendo, mejorar mis habilidades y participar en proyectos desafiantes.`,
        titleHowLong: `7. ¿Cuánto tiempo lleva desarrollar un proyecto?`,
        HowLongTxt: `El tiempo de desarrollo depende de la complejidad del proyecto, de las funcionalidades requeridas y de los objetivos
         acordados con el cliente. Durante la fase inicial establecemos una estimación realista y, cuando existen plazos concretos,
          hago todo lo posible por cumplirlos. En proyectos de mayor tamaño es posible realizar entregas por fases, publicando una primera versión
           completamente funcional y continuando posteriormente con nuevas funcionalidades. Los proyectos más pequeños, como landing pages o plantillas,
            pueden completarse en pocos días o en varias semanas, dependiendo también de mi carga de trabajo. Solo acepto nuevos proyectos cuando estoy seguro 
            de poder garantizar la calidad del trabajo y cumplir los plazos establecidos.`,
        titleContact: `8. ¿Cómo puedo ponerme en contacto contigo?`,
        contactTxt: `Puedes contactar conmigo fácilmente desde la sección Contacto de mi portfolio.
         Allí encontrarás varias formas de comunicarte conmigo, como WhatsApp, un enlace directo
          para enviar un correo electrónico desde tu dispositivo y un formulario de contacto para 
          escribirme directamente desde la web. También encontrarás un enlace a mi perfil de LinkedIn
           para conocer mejor mi trayectoria profesional. Normalmente respondo en un plazo máximo de 24 horas 
           y siempre estoy disponible para hablar sobre nuevas ideas, proyectos, colaboraciones u oportunidades profesionales.`,
        seeProject: `Ver proyecto`
    }
}


/* Legge la lingua selezionata e restituisce il testo corrispondente. 
Se manca una traduzione, usa quella italiana. */
export const translate = (key) => {
    const lang = document.body.dataset.lang || "it";

    return translations[lang]?.[key]
        ?? translations.it[key]
        ?? key;
};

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

    /* uso un oggetto perché le lingue sul body
    sono state salvate come it eng esp e non coinciderebbero
    e html lang richiede en no eng exp */
    const htmlLanguages = {
        it: "it",
        eng: "en",
        esp: "es"
    };

    document.documentElement.lang = htmlLanguages[lang];

    dataTranslations.forEach(ts => {

        const key = ts.dataset.i18nHtml;

        if (lang) {
            bodyData.lang = lang;
            const traduct = translations[lang][key];
            ts.textContent = traduct;
        }
    })


    document.querySelectorAll("[data-i18n-aria]").forEach(element => {
        const key = element.dataset.i18nAria;
        element.setAttribute("aria-label", translations[lang][key]);
    });

    saveAll();
}

export const initLanguageListener = () => {
    language.addEventListener("change", () => {
        bodyData.lang = language.value
        showTranslations();
    })
}

/* Funzione che controlla i click su mobile queste
funzionalità sono esclusive mobile o tablet   */
const boxContatc = document.querySelectorAll(".boxContatc");
const bubbles = document.querySelectorAll(".bubble");

export const isMobile = () => {
    if (MQ.md.matches) {

        /*funzione che si occpua di apirire le card 
        al click su contact  */
        if (page.includes("contact")) {
            boxContatc.forEach(boxC => {

                boxC.addEventListener("click", () => {



                    const description = boxC.closest(".boxContatc");


                    if (description.classList.contains("is-open")) {
                        description.classList.remove("is-open");

                    } else {
                        description.classList.add("is-open");
                    }


                    boxContatc.forEach(box => {
                        if (description !== box) {
                            box.classList.remove("is-open");
                        }
                    })
                })

                /* Tab per selezionare la card e Invio o Spazio per aprirla e richiuderla */



                boxC.addEventListener("keydown", (e) => {
                    if (e.target !== boxC || e.repeat) return;
                    /* e.target !== boxC: lascia funzionare normalmente Invio sui link interni.
                     e.repeat: evita aperture e chiusure ripetute tenendo premuto il tasto. */
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        boxC.click();
                        /* preventDefault(): impedisce soprattutto che Spazio faccia scorrere la pagina.
            boxC.click(): esegue la tua logica già esistente, che alterna .is-open e chiude le altre card. */
                    }
                });


            })
        }
        /* funzione che si occuppa di  aprire
        una bolla per volta in project  */
        if (page.includes("project")) {
            bubbles.forEach(bu => {
                bu.addEventListener("click", (e) => {
                    const bubble = e.currentTarget;
                    bubble.classList.toggle("hovered");
                })

                bu.addEventListener("keydown", (e) => {
                    if (e.target !== bu || e.repeat) return;

                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        bu.click();
                    }
                });
            })
        }

    }
}

MQ.md.addEventListener("change", () => {
    window.location.reload();
});
