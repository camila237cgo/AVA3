const formulario = document.getElementById("cadastroForm");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    // Verifica se todos os campos foram preenchidos
    if (nome === "" || email === "" || senha === "" || confirmarSenha === "") {
        mensagem.style.color = "red";
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    // Validação do e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
        mensagem.style.color = "red";
        mensagem.textContent = "Digite um e-mail válido.";
        return;
    }

    // Senha com pelo menos 8 caracteres
    if (senha.length < 8) {
        mensagem.style.color = "red";
        mensagem.textContent = "A senha deve ter pelo menos 8 caracteres.";
        return;
    }

    // Confirmação de senha
    if (senha !== confirmarSenha) {
        mensagem.style.color = "red";
        mensagem.textContent = "As senhas não coincidem.";
        return;
    }

    // Sucesso
    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso!";
});