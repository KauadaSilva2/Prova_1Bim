var dadosLista = [];

function salvarUser(){
let nomeUser = document.getElementById('nome').value;

if(nomeUser){
    dadosLista.push(nomeUser);
    console.log(dadosLista);
    document.getElementById('nome').value = "";
 }else {
    alert("Informe o gasto a ser cadastrado")
 }
}



function CriaLista(){
    let Tabela = document.getElementById('tabela').innerHTML = "<tr><th>Nome</th><th>Ações</th></tr>";
    for(leti = 0; i  <= (dadosLista.length -1); i++){
        tabela += "<tr><td>" + dadosLista[i] + "</td><td><button onclick='editar'(this.parentNode.parentNode.rowIndex>Editar<button>Editar</button><button>Excluir</button></td></tr>";
        document.getElementById('tabela').innerHTML = tabela;
    }
}