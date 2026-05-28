
const turtleLog = document.getElementById("turtle-log");
const popup = document.getElementById("popup-message");
const logo = document.querySelector(".logo-box");
const containerInner = document.querySelector(".container-inner");
const btnLang = document.querySelector(".btn-lang");
const settingsPanel = document.querySelector(".settings-panel");
/* turtleLog.addEventListener("click", () => {
    popup.classList.add("message-visible");
}) */

logo.addEventListener("animationend", () => {
    popup.classList.add("message-visible");
})

turtleLog.addEventListener("click", () => {
    containerInner.classList.toggle("visibility");
})

btnLang.addEventListener("click", () => {
    settingsPanel.classList.toggle("choseLang");
})