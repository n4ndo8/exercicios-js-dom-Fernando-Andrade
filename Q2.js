function mudarForma() {
    const mudarForma = document.getElementById("forma");
    const mudarBotao = document.getElementById("btn-forma");

if (mudarBotao.innerText === "Mudar Forma") {
    mudarForma.style.borderRadius = "0%";
    mudarBotao.innerText = "Forma Original";
} else {
    mudarForma.style.borderRadius = "50%";
    mudarBotao.innerText = "Mudar Forma";
}
}