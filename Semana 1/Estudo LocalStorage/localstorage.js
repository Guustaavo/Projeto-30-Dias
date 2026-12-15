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

var id = objetos.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;
var idEditando = null;

function limparFormulario() {
    document.getElementById("inputNome").value = "";
    document.getElementById("inputDetalhe").value = "";
}

function listarObjetos() {
    const listaInfos = document.getElementById("lista-infos");
    listaInfos.innerHTML = "";

    objetos.forEach(objeto => {
        listaInfos.innerHTML += `
            <li>
                <span><strong>${objeto.nome}</strong> — ${objeto.detalhe}</span>
                <button type="button" class="btn-editar" onclick="editarObjeto(${objeto.id})">Editar</button>
                <button type="button" class="btn-excluir" onclick="excluirObjeto(${objeto.id})">Excluir</button>
            </li>
        `;
    });
}

function adicionarObjeto() {
    var nome = document.getElementById("inputNome").value;
    var detalhe = document.getElementById("inputDetalhe").value;

    if (!nome || !detalhe) {
        alert("Preencha os campos!");
        return;
    }

    if (idEditando !== null) {
        var index = objetos.findIndex((item) => item.id === idEditando);

        objetos[index] = {
            id: idEditando,
            nome: nome,
            detalhe: detalhe
        };

        localStorage.setItem("objetos", JSON.stringify(objetos));
        cancelarEditar();
    } else {
        var novoObjeto = {
            id: id,
            nome,
            detalhe
        };

        objetos.push(novoObjeto);
        id++;
        localStorage.setItem("objetos", JSON.stringify(objetos));
        limparFormulario();
    }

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
    cancelarEditar();
}

function editarObjeto(idObjeto) {
    var objeto = objetos.find((item) => item.id === idObjeto);
    if (!objeto) return;

    document.getElementById("inputNome").value = objeto.nome;
    document.getElementById("inputDetalhe").value = objeto.detalhe;

    document.getElementById("btn-salvar").textContent = "Salvar Alterações";
    document.getElementById("btn-cancelar").classList.remove("oculto");


    idEditando = idObjeto;
}

function cancelarEditar() {
    limparFormulario();
    idEditando = null;

    document.getElementById("btn-salvar").textContent = "Adicionar";
    document.getElementById("btn-cancelar").classList.add("oculto");
}

listarObjetos();