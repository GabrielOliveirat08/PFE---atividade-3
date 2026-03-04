function gerarTicket(){
    const nomeRaw = document.getElementById("input-nome").value;
    const nomeLimpo = nomeRaw.toUpperCase().trim();

    const dataAtual = new Date ();
    const dataPrazo = new Date ();

    if (nomeLimpo >= 3 ){
    }

    dataPrazo.setDate(dataAtual.getDate() + 7);

    document.getElementById("out-nome").innerText = nomeLimpo;
    document.getElementById("out-data").innerText = dataAtual.toLocaleDateString('pt-br');
    
    document.getElementById("out-prazo").innerText = dataAtual.toLocaleDateString('pt-br');

    document.getElementById("ticket-resultado").style.display = "block";

    // select urgencia //


}