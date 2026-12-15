var cardapio = [
    {
        id: 1,
        nome: "Copo da Casa de Chocolate com Morango",
        categoria: "Copos da Casa 150ml",
        preco: 14,
        disponibilidade: "sim",
        montagem: 15,
        descricao: "O equilíbrio perfeito entre o doce e o azedinho na medida certa (150ml)."
    },
    {
        id: 2,
        nome: "Copo Supremo Triplo Chocolate",
        categoria: "Chocolatudos",
        preco: 18,
        disponibilidade: "nao",
        montagem: 20,
        descricao: "Creme de brigadeiro gourmet, mousse de chocolate meio amargo e pedaços crocantes de brownie."
    }
];

var id = 3;
var idEditando = null;

function listarCardapio() {
    const listaPratos = document.getElementById("lista-pratos");
    listaPratos.innerHTML = "";

    var filtroNome = document.getElementById("busca").value.toLowerCase();
    var filtroCategoria = document.getElementById("filtro-categoria").value;

    var docesFiltrados = cardapio.filter(doce => {
        var bateNome = doce.nome.toLowerCase().includes(filtroNome);
        var bateCategoria = filtroCategoria === "" || doce.categoria === filtroCategoria;

        return bateNome && bateCategoria;
    });

    docesFiltrados.forEach(doce => {
        var classeDisponibilidade = doce.disponibilidade === "sim" ? "disponivel" : "esgotado";
        var textoDisponibilidade = doce.disponibilidade === "sim" ? "Disponível na vitrine" : "Esgotado hoje";

        listaPratos.innerHTML += `
                <article class="prato-card ${classeDisponibilidade}">
                    <div class="prato-topo">
                        <span class="prato-categoria">${doce.categoria}</span>
                        <span class="status-badge disponivel">${textoDisponibilidade}</span>
                    </div>
                    <h3 class="prato-nome">${doce.nome}</h3>
                    <p class="prato-desc">${doce.descricao}</p>
                    <div class="prato-info">
                        <span class="prato-preco">R$ ${Number(doce.preco).toFixed(2)}</span>
                        <span class="prato-tempo">⏱ ${doce.montagem} min</span>
                    </div>
                    <div class="prato-acoes">
                        <button class="btn-editar" onclick="editarDoce(${doce.id})">Editar</button>
                        <button class="btn-excluir" onclick="excluirDoce(${doce.id})">Excluir</button>
                    </div>
                </article>
        `;
    })

    if (docesFiltrados.length <= 0) {
        var mensagem = document.getElementById("estado-vazio").textContent = "Nenhum doce cadastrado no cardápio ainda.";
    } else {
        mensagem = document.getElementById("estado-vazio").textContent = "";
    };
}

function limparFormulario() {
    var nome = document.getElementById("nome").value = "";
    var categoria = document.getElementById("categoria").value = "";
    var preco = document.getElementById("preco").value = "";
    var disponivel = document.getElementById("disponivel").value = "sim";
    var tempo = document.getElementById("tempo").value = "";
    var descricao = document.getElementById("descricao").value = "";
};

function cadastrarDoce() {
    var nome = document.getElementById("nome").value;
    var categoria = document.getElementById("categoria").value;
    var preco = document.getElementById("preco").value;
    var disponivel = document.getElementById("disponivel").value;
    var tempo = document.getElementById("tempo").value;
    var descricao = document.getElementById("descricao").value;

    if (!nome || !categoria || !preco || !disponivel || !tempo || !descricao) {
        alert("Preencha o formulário completo antes de cadastrar um doce! ⚠️");
        return;
    };

    if (idEditando !== null) {
        var index = cardapio.findIndex((item) => item.id === idEditando);

        cardapio[index] = {
            id: idEditando,
            nome,
            categoria,
            preco,
            disponibilidade: disponivel,
            montagem: tempo,
            descricao,
        };

        cancelarEditar();
    } else {
        var novoDoce = {
            id: id,
            nome,
            categoria,
            preco,
            disponibilidade: disponivel,
            montagem: tempo,
            descricao,
        };

        cardapio.push(novoDoce);
        id++;
        limparFormulario();
    }
    listarCardapio();
}

function editarDoce(idDoce) {
    var doce = cardapio.find((item) => item.id === idDoce);

    var nome = document.getElementById("nome").value = doce.nome;
    var categoria = document.getElementById("categoria").value = doce.categoria;
    var preco = document.getElementById("preco").value = doce.preco;
    var disponivel = document.getElementById("disponivel").value = doce.disponibilidade;
    var tempo = document.getElementById("tempo").value = doce.montagem;
    var descricao = document.getElementById("descricao").value = doce.descricao;

    var formTitulo = document.getElementById('form-titulo').textContent = "Editar doce";
    var btnSalvar = document.getElementById('btn-salvar').textContent = "Salvar Alterações";
    var btnCancelar = document.getElementById("btn-cancelar").classList.remove("oculto");

    idEditando = idDoce;
}

function excluirDoce(idDoce) {
    var confirmar = confirm("Você realmente deseja apagar esse doce do cardápio?! ⚠️");
    
    if (!confirmar) {
        return;
    }
    cardapio = cardapio.filter((item) => item.id !== idDoce);
    listarCardapio();
    cancelarEditar();
}

function cancelarEditar() {
    limparFormulario();
    idEditando = null;
    var formTitulo = document.getElementById('form-titulo').textContent = "Novo Doce no Cardápio";
    var btnSalvar = document.getElementById('btn-salvar').textContent = "Adicionar ao Cardápio";
    var btnCancelar = document.getElementById("btn-cancelar").classList.add("oculto");
}

listarCardapio();