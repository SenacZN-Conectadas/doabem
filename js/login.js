
const formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;
        const mensagem = document.getElementById("mensagemLogin");

        mensagem.textContent = "";
        mensagem.style.color = "red";

        // Verificar campos
        if (!email || !senha) {
            mensagem.textContent = "Preencha o e-mail e a senha!";
            return;
        }

        // Buscar usuários cadastrados
        const usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];

        // Procurar usuário pelo e-mail
        const usuario = usuarios.find(item => item.email === email);

        if (!usuario) {
            mensagem.textContent = "E-mail não encontrado!";
            return;
        }

        // Verificar senha
        if (usuario.senha !== senha) {
            mensagem.textContent = "Senha incorreta!";
            return;
        }

        // Criar sessão sem incluir a senha
        const sessao = {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            endereco: usuario.endereco,
            tipoConta: usuario.tipoConta
        };

        // Salvar usuário conectado
        localStorage.setItem("usuarioLogado", JSON.stringify(sessao));

        mensagem.style.color = "green";
        mensagem.textContent = "Login realizado com sucesso!";

        setTimeout(function () {
            window.location.href = "../index.html";
        }, 1000);
    });
}

// Mostrar e ocultar senha
const mostrarSenha = document.getElementById("mostrarSenha");
const campoSenha = document.getElementById("senha");

if (mostrarSenha && campoSenha) {
    mostrarSenha.addEventListener("click", function () {
        if (campoSenha.type === "password") {
            campoSenha.type = "text";
            mostrarSenha.textContent = "Ocultar";
        } else {
            campoSenha.type = "password";
            mostrarSenha.textContent = "Mostrar";
        }
    });
}
