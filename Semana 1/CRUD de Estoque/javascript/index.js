var produtos = [
    {
        id: 1,
        nome: "Teclado Redragon Fizz Pro RGB",
        categoria: "Periféricos",
        quantidade: 7,
        preco: 197.90
    },
    {
        id: 2,
        nome: "iPhone 17 Pro Max 512gb",
        categoria: "Eletrônicos",
        quantidade: 2,
        preco: 197.90
    }
];

var id = 3;
var idEditando = null;

function limparFormulario() {
    var nome = document.getElementById("nome").value = "";
    var categoria = document.getElementById("categoria").value = "";
    var quantidade = document.getElementById("quantidade").value = "";
    var preco = document.getElementById("preco").value = "";
};

function listarProdutos() {
    const listaProdutos = document.getElementById("lista-produtos");
    listaProdutos.innerHTML = "";

    // 1. Pega o texto digitado na busca (em minúsculo para ignorar maiúsculas/minúsculas)
    var termoBusca = document.getElementById("busca").value.toLowerCase();

    // 2. Filtra o array original sem apagar os produtos reais
    var produtosFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termoBusca)
    );


    produtosFiltrados.forEach(produto => {
        var classeEstoque = Number(produto.quantidade) <= 5 ? "estoque-baixo" : "";

        listaProdutos.innerHTML += `
        <tr>
        <td>${produto.nome}</td>
                <td>${produto.categoria}</td>
                <td class="${classeEstoque}">${produto.quantidade}</td>
                <td>${produto.preco}</td>
                <td class="acoes">
                <button class="btn-editar" onclick="editarProduto(${produto.id})">Editar</button>
                <button class="btn-excluir" onclick="excluirProduto(${produto.id})">Excluir</button>
                </td>
                </tr> 
        `;
    });

    if (produtos.length <= 0) {
        var mensagem = document.getElementById("estado-vazio").textContent = "Nenhum produto cadastrado no estoque.";
    } else {
        mensagem = document.getElementById("estado-vazio").textContent = "";
    };
};

function cadastrarProduto() {
    var nome = document.getElementById("nome").value;
    var categoria = document.getElementById("categoria").value;
    var quantidade = document.getElementById("quantidade").value;
    var preco = document.getElementById("preco").value;

    if (!nome || !categoria || !quantidade || !preco) {
        alert("Preencha o formulário completo antes de cadastrar um produto! ⚠️");
        return;
    };

    if (idEditando !== null) {
        var index = produtos.findIndex((item) => item.id === idEditando);

        produtos[index] = {
            id: idEditando,
            nome: nome,
            categoria: categoria,
            quantidade: quantidade,
            preco: preco
        };

        cancelarEditar();
    } else {
        var novoProduto = {
            id: id,
            nome,
            categoria,
            quantidade,
            preco
        };

        produtos.push(novoProduto);
        id++;
        limparFormulario();
    }
    listarProdutos();
};

function excluirProduto(idProduto) {
    var deletar = confirm("Tem certeza que quer deletar o produto?! ⚠️");

    if (!deletar) {
        return;
    }

    produtos = produtos.filter((item) => item.id !== idProduto);
    listarProdutos();
    cancelarEditar();
};

function editarProduto(idProduto) {
    var produto = produtos.find((item) => item.id === idProduto);

    var nome = document.getElementById("nome").value = produto.nome;
    var categoria = document.getElementById("categoria").value = produto.categoria;
    var quantidade = document.getElementById("quantidade").value = produto.quantidade;
    var preco = document.getElementById("preco").value = produto.preco;

    var formTitulo = document.getElementById('form-titulo').textContent = "Editar Produto";
    var btnSalvar = document.getElementById('btn-salvar').textContent = "Salvar Alterações";
    var btnCancelar = document.getElementById("btn-cancelar").classList.remove("oculto");

    idEditando = idProduto;
};

function cancelarEditar() {
    limparFormulario();
    idEditando = null;
    var formTitulo = document.getElementById('form-titulo').textContent = "Adicionar Produto";
    var btnSalvar = document.getElementById('btn-salvar').textContent = "Salvar Produto";
    var btnCancelar = document.getElementById("btn-cancelar").classList.add("oculto");
};

listarProdutos();