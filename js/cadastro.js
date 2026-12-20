
const formCadastro = document.getElementById("formCadastro");

document.querySelectorAll("[data-toggle-password]").forEach(botao => {
    const campoSenha = document.getElementById(botao.dataset.togglePassword);

    if (!campoSenha) {
        return;
    }

    botao.addEventListener("click", function () {
        const senhaVisivel = campoSenha.type === "password";
        campoSenha.type = senhaVisivel ? "text" : "password";
        botao.setAttribute("aria-pressed", String(senhaVisivel));
        botao.setAttribute(
            "aria-label",
            senhaVisivel ? botao.dataset.labelHide : botao.dataset.labelShow
        );
    });
});

if (formCadastro) {
    formCadastro.addEventListener("submit", function (event) {
        event.preventDefault();

        const tipoPessoa = document.querySelector('input[name="tipoPessoa"]:checked');
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const telefone = document.getElementById("telefone").value.trim();
        const endereco = document.getElementById("endereco").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;
        const tiposDoacao = Array.from(
            document.querySelectorAll('input[name="tiposDoacao"]:checked'),
            checkbox => checkbox.value
        );
        const tipoConta = document.querySelector('input[name="tipoConta"]:checked');

        const mensagem = document.getElementById("mensagemErro");

        mensagem.textContent = "";
        mensagem.style.color = "red";

        // Verificar campos
        if (!tipoPessoa || !nome || !email || !telefone || !endereco || !senha || !confirmarSenha || !tipoConta) {
            mensagem.textContent = "Preencha todos os campos!";
            return;
        }

        if (tiposDoacao.length === 0) {
            mensagem.textContent = "Selecione ao menos um tipo de doação!";
            return;
        }

        // Verificar tamanho da senha
        if (senha.length < 8) {
            mensagem.textContent = "A senha deve ter pelo menos 8 caracteres!";
            return;
        }

        // Verificar confirmação da senha
        if (senha !== confirmarSenha) {
            mensagem.textContent = "As senhas não são iguais!";
            return;
        }

        // Buscar usuários cadastrados
        let usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];

        // Verificar se o e-mail já existe
        const emailExiste = usuarios.some(usuario => usuario.email === email);

        if (emailExiste) {
            mensagem.textContent = "Este e-mail já está cadastrado!";
            return;
        }

        // Criar novo usuário
        const novoUsuario = {
            id: Date.now(),
            tipoPessoa: tipoPessoa.value,
            nome: nome,
            email: email,
            telefone: telefone,
            endereco: endereco,
            senha: senha,
            tiposDoacao: tiposDoacao,
            tipoConta: tipoConta.value,
            dataCadastro: new Date().toLocaleDateString("pt-BR")
        };

        // Salvar usuário
        usuarios.push(novoUsuario);

        localStorage.setItem("usuariosDoaBem", JSON.stringify(usuarios));

        // Criar sessão sem armazenar a senha
        const sessao = {
            id: novoUsuario.id,
            tipoPessoa: novoUsuario.tipoPessoa,
            nome: novoUsuario.nome,
            email: novoUsuario.email,
            telefone: novoUsuario.telefone,
            endereco: novoUsuario.endereco,
            tiposDoacao: novoUsuario.tiposDoacao,
            tipoConta: novoUsuario.tipoConta
        };

        localStorage.setItem("usuarioLogado", JSON.stringify(sessao));

        mensagem.style.color = "green";
        mensagem.textContent = "Cadastro realizado com sucesso!";

        formCadastro.reset();

        setTimeout(function () {
            window.location.href = "../index.html";
        }, 1500);
    });
}
