function inserirTitulo() {

    const TextoTitulo = document.getElementById("titulo");

    const TextoCampo = document.getElementById("txt-titulo").value;

    TextoTitulo.innerText = TextoCampo;

    TextoTitulo.style.color = "blue";

}