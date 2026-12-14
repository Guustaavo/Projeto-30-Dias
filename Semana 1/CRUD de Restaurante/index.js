var cardapio = [
    {
        id: 1,
        nome: "Copo da Casa de Chocolate com Morango",
        categoria: "Copos da Casa 150ml",
        preco: 14,
        disponibilidade: "Disponível na Vitrine",
        montagem: "15",
        descricao: "O equilíbrio perfeito entre o doce e o azedinho na medida certa (150ml)."
    },
    {
        id: 2,
        nome: "Copo Supremo Triplo Chocolate",
        categoria: "Chocolatudos",
        preco: 18,
        disponibilidade: "Esgotado",
        montagem: "20",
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
        var classeDisponibilidade = doce.disponibilidade === "Disponível na Vitrine" ? "disponivel" : "esgotado";

        listaPratos.innerHTML += `
                <article class="prato-card">
                    <div class="prato-topo">
                        <span class="prato-categoria">${doce.categoria}</span>
                        <span class="status-badge disponivel">${classeDisponibilidade}</span>
                    </div>
                    <h3 class="prato-nome">${doce.nome}</h3>
                    <p class="prato-desc">${doce.descricao}</p>
                    <div class="prato-info">
                        <span class="prato-preco">R$ ${doce.preco.toFixed(2)}</span>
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

listarCardapio();