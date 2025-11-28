function validarFormulario() {
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const mensagem = document.getElementById('mensagem');

    if (nome === '' || cpf === '') {
        mensagem.innerText = "Os campos Nome e CPF são obrigatórios.";
        mensagem.style.color = "red";
        return;
    }

    const cpfValido = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
    if (!cpfValido.test(cpf)) {
        mensagem.innerText = "CPF inválido. Formato correto: 000.000.000-00";
        mensagem.style.color = "red";
        return;
    }
    mensagem.innerText = "cadastro validado com sucesso!";
    mensagem.style.color = "green";
}