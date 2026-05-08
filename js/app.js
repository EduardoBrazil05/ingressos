document.getElementById('qtd').value = 1

function comprar () {
    let tipoDeIngresso = document.getElementById('tipo-ingresso').value;
    let numeroDeIngresso = parseInt(document.getElementById('qtd').value);
    
    if (tipoDeIngresso == 'pista') {
        comprarPista (numeroDeIngresso);
    } else if (tipoDeIngresso == 'inferior'){
        comprarInferior (numeroDeIngresso)
    } else {
        comprarSuperior(numeroDeIngresso)
    }
}

function comprarPista (numeroDeIngresso) {
    let totalPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (numeroDeIngresso > totalPista) {
        alert ('Quantidade de ingressos indisponiveis')
    } else {
        totalPista = totalPista - numeroDeIngresso;
        document.getElementById('qtd-pista').textContent = totalPista
        alert ('Compra realizada com sucesso!')
    }
}

function comprarInferior (numeroDeIngresso) {
    let totalInferior = document.getElementById('qtd-inferior').textContent;
    if (numeroDeIngresso > totalInferior){
        alert ('Quantidade de ingressos indisponiveis')
    }   else {
        totalInferior = totalInferior - numeroDeIngresso;
        document.getElementById('qtd-inferior').textContent = totalInferior;
        alert ('Compra realizada com sucesso!')
    }
}

function comprarSuperior (numeroDeIngresso) {
    let totalsuperior = document.getElementById('qtd-superior').textContent;
    if (numeroDeIngresso > totalsuperior) {
        alert ('Quantidade de ingressos indisponiveis');
    } else {
        totalsuperior = totalsuperior - numeroDeIngresso
        document.getElementById('qtd-superior').textContent = totalsuperior;
        alert ('Compra realizada com sucesso!')
    }
}