/*      codice da eseguire prima che venga mostrata la pagina: decide subito se attivare 
 il preloader, evitando che compaia brevemente quando è già stato visto.
 In alternativa puoi metterlo su un file js proprio   */

const preloaderSeen = sessionStorage.getItem("preloaderSeen");
const reduceMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (preloaderSeen !== "true" && !reduceMotion) {
    document.documentElement.classList.add("preloading");
}


