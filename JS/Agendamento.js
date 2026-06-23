function agendar(){

    // pega o valor digitado nos inputs
    let nome = document.getElementById("nome").value;
    let data = document.getElementById("data").value;
    let hora = document.getElementById("hora").value;


    // verifica se algum campo ta vazio ou n
    if(!nome || !data || !hora){

        // mostra o alert
        alert("Preencha todos os campos!");

        // para a função
        return;
    }


    // pega a div onde os agendamentos vão aparecer
    let lista = document.getElementById("ListaAgendamento");


    // cria um novo <p>
    let item = document.createElement("p");
    item.classList.add("texto-confirmado");

    // adiciona texto dentro do <p>
    //
    // ${}
    // serve para colocar variáveis dentro do texto
    item.textContent = `${nome} agendou para ${data} às ${hora}`;


    // coloca o <p> dentro da div
    lista.appendChild(item);


    // limpa os inputs depois do agendamento
    document.getElementById("nome").value = "";
    document.getElementById("data").value = "";
    document.getElementById("hora").value = "";

}