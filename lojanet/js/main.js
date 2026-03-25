const listaProdutos = document.getElementById("lista-produtos");
const tema = document.getElementById("trocaTema");
const aumenta = document.getElementById("aumenta");
const diminui = document.getElementById("diminui");
const lerpg = document.getElementById("lerPg");



let produtos = [];

async function buscarProdutos() {
    const resposta = await fetch("assets/data/produtos.json");
    produtos = await resposta.json();
    mostrarProdutos(produtos);
}

function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";
    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
                <img src="${produto.imagem}" alt="Imagem do Produto ${produto.nome}" style="">
                <h3>${produto.nome}</h3>
                <p>${(produto.descricao).substring(0,20) + "..."}</p>
                <p>R$ ${produto.preco.toFixed(2)}</p>
                <button class="btn-detalhes" tabindex="0">Ver Detalhes</button>
                <button tabindex="0">Comprar</button>
        `;
        const botaoDetalhes = card.querySelector(".btn-detalhes");
        botaoDetalhes.addEventListener("click", () => {
            window.location.href = `pages/detalhe.html?produto=${produto.slug}`;
        });
        listaProdutos.appendChild(card);
    });
}

function trocaTema(){
    const body = document.body;
    const temaAtual = body.getAttribute("data-bs-theme");
    if (temaAtual === "dark") {
        body.setAttribute("data-bs-theme", "light");
    } else {
        body.setAttribute("data-bs-theme", "dark");
    }
}

function aumentarTexto(){
    document.body.style.fontSize ="25px";
}

function diminuirTexto(){
    document.body.style.fontSize ="14px";
}

function lerPagina(){
    const texto = document.body.innerText;
    const fala = new SpeechRecognitionAlternative(texto);
    fala.lang = "pt-BR";
    speechSynthesis.speak(fala);
}

lerpg.addEventListener("click", lerPagina);
lerpg.addEventListener("keydown", function (event){
    if(event.key === "Enter"){
        lerPagina();
    }
});
aumenta.addEventListener("click", aumentarTexto);
aumenta.addEventListener("keydown", function (event){
    if(event.key === "Enter"){
        aumentarTexto();
    }
});

diminui.addEventListener("click", diminuirTexto);
diminui.addEventListener("keydown", function (event){
    if(event.key === "Enter"){
        diminuirTexto();
    }
});


tema.addEventListener("click", trocaTema);
tema.addEventListener("keydown", function (event){
    if(event.key === "Enter"){
        trocaTema;
    }
}); 


document.addEventListener("DOMContentLoaded", () => {
    buscarProdutos();
});