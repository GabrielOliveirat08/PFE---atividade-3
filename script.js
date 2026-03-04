function gerarTicket() {

    const nomeRaw = document.getElementById("input-nome").value;
    let nomeLimpo = document.getElementById("input-nome").value.trim();

    if (nomeLimpo.length <= 3) {
        alert("O nome deve ter pelo menos 3 caracteres.");
        return;
    }

    nomeLimpo = nomeLimpo.toUpperCase();

    const partesNome = nomeLimpo.split(" "); // corta o nome em varias partes a cada espaço //

    const primeiroNome = partesNome[0]; // priemiro nome 0 //
    const ultimoNome = partesNome[partesNome.length - 1]; // o resultado do lenght -1 para ir pro ultimo //

    const nomeFormatado = primeiroNome + " " + ultimoNome;

    const urgencia = document.getElementById("urgencia").value;

    let diasPrazo;

    if (urgencia === "alta") {
    diasPrazo = 2;
    } 
    
    else if (urgencia === "media") {
    diasPrazo = 7;
    } 
    
    else {
    diasPrazo = 10;
    }

    const dataAtual = new Date();
    const dataPrazo = new Date();

    dataPrazo.setDate(dataAtual.getDate() + diasPrazo);

    document.getElementById("out-nome").innerText = nomeFormatado;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById("out-prazo").innerText = dataPrazo.toLocaleDateString('pt-BR');

    document.getElementById("ticket-resultado").style.display = "block";
}