let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome,
        preco
    });

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarCarrinho();

    mostrarNotificacao(nome + " foi pro carrinho ✨");
}

function atualizarCarrinho() {

    const lista = document.getElementById("lista-carrinho");
    const total = document.getElementById("total");
    const contador = document.getElementById("contador");

    if (contador) {
        contador.innerText = carrinho.length;
    }

    if (!lista || !total) {
        return;
    }

    lista.innerHTML = "";

    let soma = 0;

    carrinho.forEach((produto, index) => {

        soma += produto.preco;

        lista.innerHTML += `
            <div class="item">
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2)}</p>
                <button onclick="removerItem(${index})">
                    Remover
                </button>
            </div>
        `;
    });

    total.innerText = "Total: R$ " + soma.toFixed(2);
}

function removerItem(index) {

    carrinho.splice(index, 1);

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    atualizarCarrinho();
}

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Carrinho vazio... 😭");
        return;
    }

    alert("Compra finalizada com sucesso! 🛍️");

    carrinho = [];

    localStorage.removeItem("carrinho");

    atualizarCarrinho();
}

function abrirCarrinho() {

    const painel = document.getElementById("painel");

    if (painel) {
        painel.classList.add("ativo");
    }
}

function fecharCarrinho() {

    const painel = document.getElementById("painel");

    if (painel) {
        painel.classList.remove("ativo");
    }
}

function mostrarNotificacao(texto) {

    const div = document.createElement("div");

    div.classList.add("notificacao");

    div.innerText = texto;

    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 2000);
}

function rolarProdutos() {

    const produtos = document.getElementById("produtos");

    if (produtos) {
        produtos.scrollIntoView({
            behavior: "smooth"
        });
    }
}

function adicionarEgipcio() {

    const select = document.getElementById("Cronograma Perfeito-select");

    const modelo = select.options[select.selectedIndex].text.split(" - ")[0];
    const preco = Number(select.value);

    adicionarCarrinho(`Cronograma Perfeito - ${modelo}`, preco);
}

function adicionarProgressiva() {

    const select = document.getElementById("progressiva-sem-formol-select");

    const modelo = select.options[select.selectedIndex].text.split(" - ")[0];
    const preco = Number(select.value);

    adicionarCarrinho(`Progressiva sem formol - ${modelo}`, preco);
}

function adicionarProgressivaCom() {

    const select = document.getElementById("progressiva-com-formol-select");

    const modelo = select.options[select.selectedIndex].text.split(" - ")[0];
    const preco = Number(select.value);

    adicionarCarrinho(`Progressiva com formol - ${modelo}`, preco);
}

window.onload = function () {
    atualizarCarrinho();
};