
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado") || "null");
const parametrosUrl = new URLSearchParams(window.location.search);
const acaoDoacao = parametrosUrl.get("acao") === "doar";
const instituicaoId = acaoDoacao ? parametrosUrl.get("instituicao") : null;

function obterParametrosDoacao() {
    if (!acaoDoacao) {
        return "";
    }

    const parametros = new URLSearchParams({ acao: "doar" });
    if (instituicaoId) {
        parametros.set("instituicao", instituicaoId);
    }
    return `?${parametros.toString()}`;
}

if (usuarioLogado && usuarioLogado.id) {
    let destino = "../index.html";

    if (usuarioLogado.perfil === "admin" || usuarioLogado.tipoConta === "admin") {
        destino = "dashboard.html";
    } else if (["doador", "beneficiario"].includes(usuarioLogado.tipoConta)) {
        const parametrosDashboard = acaoDoacao && usuarioLogado.tipoConta === "doador"
            ? obterParametrosDoacao()
            : "";
        destino = `dashboard_usuario.html${parametrosDashboard}`;
    }

    window.location.replace(destino);
}

const formLogin = document.getElementById("formLogin");

if (formLogin && !(usuarioLogado && usuarioLogado.id)) {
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

        const ehAdministrador = usuario.perfil === "admin" || usuario.tipoConta === "admin";
        // Criar sessão sem incluir a senha
        const sessao = {
            id: usuario.id,
            tipoPessoa: usuario.tipoPessoa,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            endereco: usuario.endereco,
            tiposDoacao: usuario.tiposDoacao || [],
            tipoConta: usuario.tipoConta,
            perfil: usuario.perfil || usuario.tipoConta
        };

        // Salvar usuário conectado
        localStorage.setItem("usuarioLogado", JSON.stringify(sessao));

        mensagem.style.color = "green";
        mensagem.textContent = "Login realizado com sucesso!";

        setTimeout(function () {
            if (ehAdministrador) {
                window.location.href = "dashboard.html";
            } else if (["doador", "beneficiario"].includes(usuario.tipoConta)) {
                const parametrosDashboard = acaoDoacao && usuario.tipoConta === "doador"
                    ? obterParametrosDoacao()
                    : "";
                window.location.href = `dashboard_usuario.html${parametrosDashboard}`;
            } else {
                window.location.href = "../index.html";
            }
        }, 1000);
    });
}

// Mostrar e ocultar senha
const mostrarSenha = document.getElementById("mostrarSenha");
const campoSenha = document.getElementById("senha");

if (mostrarSenha && campoSenha) {
    mostrarSenha.addEventListener("click", function () {
        const senhaVisivel = campoSenha.type === "password";
        campoSenha.type = senhaVisivel ? "text" : "password";
        mostrarSenha.setAttribute("aria-pressed", String(senhaVisivel));
        mostrarSenha.setAttribute(
            "aria-label",
            senhaVisivel ? "Ocultar senha" : "Mostrar senha"
        );
    });
}
