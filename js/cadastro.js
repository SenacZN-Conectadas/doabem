
const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
    formCadastro.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const telefone = document.getElementById("telefone").value.trim();
        const endereco = document.getElementById("endereco").value.trim();
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmarSenha").value;
        const tipoConta = document.querySelector('input[name="tipoConta"]:checked');

        const mensagem = document.getElementById("mensagemErro");

        mensagem.textContent = "";
        mensagem.style.color = "red";

        // Verificar campos
        if (!nome || !email || !telefone || !endereco || !senha || !confirmarSenha || !tipoConta) {
            mensagem.textContent = "Preencha todos os campos!";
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
            nome: nome,
            email: email,
            telefone: telefone,
            endereco: endereco,
            senha: senha,
            tipoConta: tipoConta.value,
            dataCadastro: new Date().toLocaleDateString("pt-BR")
        };

        // Salvar usuário
        usuarios.push(novoUsuario);

        localStorage.setItem("usuariosDoaBem", JSON.stringify(usuarios));

        // Criar sessão sem armazenar a senha
        const sessao = {
            id: novoUsuario.id,
            nome: novoUsuario.nome,
            email: novoUsuario.email,
            telefone: novoUsuario.telefone,
            endereco: novoUsuario.endereco,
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
