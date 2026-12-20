(() => {
    const emailAdministrador = "admin@doabem.com.br";
    const chaveVersaoCredenciaisAdmin = "doabemAdminCredentialsVersion";
    const versaoCredenciaisAdmin = "1";
    const usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];
    let administrador = usuarios.find(
        usuario => usuario.email?.toLowerCase() === emailAdministrador
    );
    let usuariosAtualizados = false;

    if (!administrador) {
        administrador = {
            id: "admin-doabem",
            nome: "Administrador DoaBem",
            email: emailAdministrador,
            senha: "conectadas",
            telefone: "",
            endereco: "",
            tipoPessoa: "juridico",
            tiposDoacao: [],
            tipoConta: "admin",
            perfil: "admin",
            dataCadastro: new Date().toLocaleDateString("pt-BR")
        };
        usuarios.push(administrador);
        usuariosAtualizados = true;
    }

    if (localStorage.getItem(chaveVersaoCredenciaisAdmin) !== versaoCredenciaisAdmin) {
        administrador.senha = "conectadas";
        administrador.tipoConta = "admin";
        administrador.perfil = "admin";
        administrador.nome = administrador.nome || "Administrador DoaBem";
        administrador.id = administrador.id || "admin-doabem";
        usuariosAtualizados = true;
    }

    if (usuariosAtualizados) {
        localStorage.setItem("usuariosDoaBem", JSON.stringify(usuarios));
    }
    if (localStorage.getItem(chaveVersaoCredenciaisAdmin) !== versaoCredenciaisAdmin) {
        localStorage.setItem(chaveVersaoCredenciaisAdmin, versaoCredenciaisAdmin);
    }

    const loginNav = document.getElementById("loginNav");
    const logoutNav = document.getElementById("logoutNav");
    const navUser = document.getElementById("navUser");
    const dashboardNav = document.getElementById("dashboardNav");

    const usuario = JSON.parse(localStorage.getItem("usuarioLogado") || "null");
    const estaLogado = Boolean(usuario && usuario.id);
    const ehAdministrador = Boolean(
        estaLogado && (usuario.perfil === "admin" || usuario.tipoConta === "admin")
    );
    const ehDoadorOuBeneficiario = Boolean(
        estaLogado && ["doador", "beneficiario"].includes(usuario.tipoConta)
    );

    if (loginNav && logoutNav) {
        loginNav.classList.toggle("hidden", estaLogado);
        logoutNav.classList.toggle("hidden", !estaLogado);

        logoutNav.addEventListener("click", () => {
            localStorage.removeItem("usuarioLogado");
            window.location.reload();
        });
    }

    if (navUser) {
        navUser.textContent = estaLogado && usuario.nome ? `Olá, ${usuario.nome}` : "";
    }

    if (dashboardNav) {
        const hrefAtual = dashboardNav.getAttribute("href");
        const destinoDashboard = ehAdministrador ? "dashboard.html" : "dashboard_usuario.html";

        if (hrefAtual) {
            dashboardNav.setAttribute(
                "href",
                hrefAtual.replace(/dashboard(?:_usuario)?\.html$/, destinoDashboard)
            );
        }
        dashboardNav.classList.toggle("hidden", !ehAdministrador && !ehDoadorOuBeneficiario);
    }

    document.querySelectorAll("[data-ajuda-agora]").forEach(link => {
        const parametrosDoacao = new URLSearchParams({ acao: "doar" });
        const idInstituicao = link.getAttribute("data-instituicao-id");
        if (idInstituicao) {
            parametrosDoacao.set("instituicao", idInstituicao);
        }

        const queryDoacao = `?${parametrosDoacao.toString()}`;
        let destino = `login.html${queryDoacao}`;
        if (ehAdministrador) {
            destino = "dashboard.html";
        } else if (ehDoadorOuBeneficiario) {
            destino = usuario.tipoConta === "doador"
                ? `dashboard_usuario.html${queryDoacao}`
                : "dashboard_usuario.html";
        }
        link.setAttribute("href", destino);
    });
})();
