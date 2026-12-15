var dadosSalvos = JSON.parse(localStorage.getItem("objetos"));

var objetos = Array.isArray(dadosSalvos) ? dadosSalvos : [
    {
        id: 1,
        nome: "Carrinho",
        detalhe: "3 itens"
    },
    {
        id: 2,
        nome: "Fase 1",
        detalhe: "1.250 pts"
    }
];

// Evita repetir ID depois de recarregar a página
var id = objetos.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;

function listarObjetos() {
    const listaInfos = document.getElementById("lista-infos");
    listaInfos.innerHTML = "";

    objetos.forEach(objeto => {
        listaInfos.innerHTML += `
            <li>
                <span><strong>${objeto.nome}</strong> — ${objeto.detalhe}</span>
                <button type="button" class="btn-excluir" onclick="excluirObjeto(${objeto.id})">Excluir</button>
            </li>
        `;
    });
}

function adicionarObjeto() {
    const nome = document.getElementById("inputNome").value;
    const detalhe = document.getElementById("inputDetalhe").value;

    if (!nome || !detalhe) {
        alert("Preencha os campos!");
        return;
    }

    var novoObjeto = {
        id: id,
        nome,
        detalhe
    };

    objetos.push(novoObjeto);
    id++;

    localStorage.setItem("objetos", JSON.stringify(objetos));
    listarObjetos();
}

function excluirObjeto(idObjeto) {
    var deletar = confirm("Tem certeza que quer deletar o objeto?!");

    if (!deletar) {
        return;
    }

    objetos = objetos.filter((item) => item.id !== idObjeto);

    localStorage.setItem("objetos", JSON.stringify(objetos));
    listarObjetos();
}

listarObjetos();