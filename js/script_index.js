// ELEMENTOS DA PÁGINA
const campoBusca = document.getElementById("campoBusca");
const btnBuscar = document.getElementById("btnBuscar");
const btnVerTodos = document.getElementById("btnVerTodos");

const filtros = document.querySelectorAll(".filtro");
const campanhas = document.querySelectorAll(".card-inicio");

const semResultados = document.getElementById("semResultados");

// CATEGORIA SELECIONADA
let categoriaAtual = "todos";

// PESQUISAR E FILTRAR
function aplicarFiltros() {

    if (!campoBusca || !semResultados) {
        return;
    }

    const pesquisa = campoBusca.value.toLowerCase().trim();

    let encontrados = 0;

    campanhas.forEach(campanha => {

        const categoria = campanha.dataset.categoria;

        const texto = campanha.textContent.toLowerCase();

        const categoriaCorreta =
            categoriaAtual === "todos" ||
            categoria === categoriaAtual;

        const pesquisaCorreta =
            texto.includes(pesquisa);

        if (categoriaCorreta && pesquisaCorreta) {

            campanha.classList.remove("hidden");

            encontrados++;

        } else {

            campanha.classList.add("hidden");

        }

    });

    // MOSTRAR RESULTADO DA PESQUISA
    semResultados.classList.toggle(
        "hidden",
        encontrados > 0
    );

}

// FILTROS DE CATEGORIA
filtros.forEach(botao => {

    botao.addEventListener("click", () => {

        filtros.forEach(filtro => {
            filtro.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        categoriaAtual = botao.dataset.filtro;

        aplicarFiltros();

    });

});

// BOTÃO DE PESQUISA
if (btnBuscar) {
    btnBuscar.addEventListener("click", aplicarFiltros);
}

// MOSTRAR TODAS AS CAMPANHAS
if (btnVerTodos && campoBusca) {
    btnVerTodos.addEventListener("click", () => {

        campoBusca.value = "";
        categoriaAtual = "todos";

        filtros.forEach(filtro => {
            filtro.classList.toggle("ativo", filtro.dataset.filtro === "todos");
        });

        aplicarFiltros();

    });
}

// PESQUISA AUTOMÁTICA
if (campoBusca) {
    campoBusca.addEventListener("input", aplicarFiltros);

    // PESQUISAR PRESSIONANDO ENTER
    campoBusca.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            aplicarFiltros();
        }

    });
}

// MENU PARA CELULAR
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        mainNav.classList.toggle("open");

    });

}

// FECHAR MENU AO CLICAR EM UM LINK
if (mainNav) {

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

        });

    });

}

const slides = document.querySelector(".slides");
const imagens = document.querySelectorAll(".slides img");
const pontos = document.querySelectorAll(".ponto");

const anterior = document.getElementById("anterior");
const proxima = document.getElementById("proxima");

let indice = 0;

if (slides && imagens.length > 0 && anterior && proxima) {
    function mostrarSlide() {
        if (!slides) {
            return;
        }

        slides.style.transform = `translateX(-${indice * 100}%)`;

        pontos.forEach((ponto, i) => {
            ponto.classList.toggle("ativo", i === indice);
        });
    }

    function proximoSlide() {
        if (imagens.length === 0) {
            return;
        }

        indice = (indice + 1) % imagens.length;
        mostrarSlide();
    }

    function slideAnterior() {
        if (imagens.length === 0) {
            return;
        }

        indice = (indice - 1 + imagens.length) % imagens.length;
        mostrarSlide();
    }

    if (proxima) {
        proxima.addEventListener("click", proximoSlide);
    }
    if (anterior) {
        anterior.addEventListener("click", slideAnterior);
    }

    pontos.forEach((ponto, i) => {
        ponto.addEventListener("click", () => {
            indice = i;
            mostrarSlide();
        });
    });

    // Troca automática a cada 4 segundos
    if (imagens.length > 0) {
        setInterval(proximoSlide, 4000);
    }
}
// CONTADOR ANIMADO

const numerosContador = document.querySelectorAll(".contador-numero");
const usuarios = JSON.parse(localStorage.getItem("usuariosDoaBem")) || [];
const usuariosPlataforma = usuarios.filter(
    usuario => usuario.perfil !== "admin" && usuario.tipoConta !== "admin"
);
const totaisUsuarios = {
    doadores: usuariosPlataforma.filter(usuario => usuario.tipoConta === "doador").length,
    beneficiarios: usuariosPlataforma.filter(usuario => usuario.tipoConta === "beneficiario").length
};
function contarDoacoesConfirmadas() {
    const doacoes = JSON.parse(localStorage.getItem("doacoesDoaBem") || "[]");
    return doacoes.filter(doacao => doacao.status === "recebida").length;
}

const totaisContadores = { ...totaisUsuarios };
if (window.CAMPANHAS_DOABEM) {
    totaisContadores.campanhas = window.CAMPANHAS_DOABEM.length;
}
totaisContadores.doacoesConfirmadas = contarDoacoesConfirmadas();

numerosContador.forEach(numero => {
    const total = totaisContadores[numero.dataset.contador];
    if (total !== undefined) {
        numero.dataset.final = total;
    }
});

window.addEventListener("storage", event => {
    if (event.key !== "doacoesDoaBem") {
        return;
    }

    const contadorDoacoes = document.querySelector('[data-contador="doacoesConfirmadas"]');
    if (!contadorDoacoes) {
        return;
    }

    const total = contarDoacoesConfirmadas();
    contadorDoacoes.dataset.final = total;
    contadorDoacoes.textContent = total.toLocaleString("pt-BR");
});

function iniciarContador(elemento) {

    const valorFinal = Number(elemento.dataset.final);
    let valorAtual = 0;

    const incremento = Math.ceil(valorFinal / 100);

    const intervalo = setInterval(() => {

        valorAtual += incremento;

        if (valorAtual >= valorFinal) {
            valorAtual = valorFinal;
            clearInterval(intervalo);
        }

        elemento.textContent = valorAtual.toLocaleString("pt-BR");

    }, 20);
}

// Iniciar quando o contador aparecer na tela

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            numerosContador.forEach(numero => {
                iniciarContador(numero);
            });

            observador.disconnect();
        }

    });

});

const secaoContador = document.querySelector(".resultados-doabem");

if (secaoContador) {
    observador.observe(secaoContador);
}