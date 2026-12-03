'use strict';

function assarPizza() {
    mostrarTela('forno');
    forno.className = 'forno assando';
    btnPararForno.disabled = false;
    btnPararForno.textContent = 'Retirar pizza';
    medidorForno.classList.remove('quase-pronto');
    pizzaQueimou = false;
    progressoForno = 0;
    pizzaForno.style.backgroundColor = '#f2c14e';
    pizzaEsteira.style.left = '0%';
    pizzaEsteira.style.backgroundColor = '#f2c14e';
    barraForno.style.width = '0%';
    barraForno.style.background = '#4caf50';
    textoForno.textContent = 'Assando...';

    window.clearInterval(timerForno);
    timerForno = window.setInterval(() => {
        progressoForno += 4;
        barraForno.style.width = `${progressoForno}%`;
        pizzaEsteira.style.left = `${progressoForno}%`;

        const corMassa = progressoForno >= 75
            ? '#d9822b'
            : progressoForno >= 40
                ? '#e9a13c'
                : '#f2c14e';
        pizzaForno.style.backgroundColor = corMassa;
        pizzaEsteira.style.backgroundColor = corMassa;

        if (progressoForno < 60) {
            barraForno.style.background = '#4caf50';
        } else if (progressoForno < 85) {
            barraForno.style.background = '#f6b352';
        } else {
            barraForno.style.background = '#e74c3c';
        }
        medidorForno.classList.toggle('quase-pronto', progressoForno >= 70);
        textoForno.textContent = progressoForno < 40
            ? 'Assando...'
            : progressoForno < 70
                ? 'Quase no ponto...'
                : 'Pode retirar a pizza!';

        if (progressoForno >= 100) {
            finalizarForno(false);
        }
    }, TEMPO_FORNO / 25);
}

function pararAssar() {
    if (!forno.classList.contains('assando')) return;
    finalizarForno(true);
}

function finalizarForno(interrompido) {
    window.clearInterval(timerForno);
    forno.classList.remove('assando');
    btnPararForno.disabled = true;
    btnPararForno.textContent = interrompido ? 'Pizza retirada' : 'Fim do assamento';
    medidorForno.classList.remove('quase-pronto');
    barraForno.style.width = '100%';
    pizzaEsteira.style.left = '100%';

    acertou = respostaCorreta;
    pizzaQueimou = !interrompido && !acertou;
    pizza.classList.remove('pizza-pronta', 'pizza-queimada');

    if (acertou) {
        forno.classList.add('pronto');
        pizzaForno.style.backgroundColor = '#f39c12';
        pizzaEsteira.style.backgroundColor = '#f39c12';
        textoForno.textContent = 'Pizza pronta!';
        pizza.classList.add('pizza-pronta');
        const gorjeta = calcularGorjeta();
        moedas += 10 + gorjeta;
        moedasGuardadas += 10 + gorjeta;
        ultimaGorjeta = gorjeta;
        salvarDado('edupizzaria_moedas', moedasGuardadas);
        atualizarHUD();
        ultimoBonusMateria = registrarAcertoMateria(perguntaAtual.tipo);
    } else if (interrompido) {
        pizzaForno.style.backgroundColor = '#d9822b';
        pizzaEsteira.style.backgroundColor = '#d9822b';
        textoForno.textContent = 'Pizza retirada!';
        ultimaGorjeta = 0;
        ultimoBonusMateria = 0;
    } else {
        forno.classList.add('queimado');
        pizzaForno.style.backgroundColor = '#333';
        pizzaEsteira.style.backgroundColor = '#333';
        textoForno.textContent = 'Pizza queimada!';
        pizza.classList.add('pizza-queimada');
        ultimaGorjeta = 0;
        ultimoBonusMateria = 0;
    }

    window.setTimeout(prepararEntrega, ESPERA_ENTREGA);
}

function prepararEntrega() {
    pararPaciencia();
    if (acertou) {
        tituloEntrega.textContent = 'Pedido entregue!';
        textoEntrega.textContent = `${perguntaAtual.cliente} adorou a resposta.`
            + (ultimaGorjeta ? ` Gorjeta: +${ultimaGorjeta} 🪙.` : '')
            + (ultimoBonusMateria ? ` Medalha de matéria: +${ultimoBonusMateria} 🪙.` : '');
        dicaEntrega.classList.add('oculto');
        btnExplicacao.classList.add('oculto');
        explicacaoEntrega.textContent = perguntaAtual.explicacao;
        explicacaoEntrega.classList.remove('oculto', 'errada');
        explicacaoEntrega.classList.add('correta');
        tocarSom('moeda');
    } else {
        tituloEntrega.textContent = pizzaQueimou ? 'Pizza queimou!' : 'Resposta errada!';
        textoEntrega.textContent = pizzaQueimou
            ? `${perguntaAtual.cliente} ficou triste. Tente outro ingrediente!`
            : `${perguntaAtual.cliente} ficou triste. A pizza foi retirada a tempo, mas a resposta não estava certa.`;
        dicaEntrega.textContent = perguntaAtual.dica;
        dicaEntrega.classList.remove('oculto');
        btnExplicacao.classList.remove('oculto');
        explicacaoEntrega.textContent = '';
        explicacaoEntrega.classList.remove('correta');
        explicacaoEntrega.classList.add('oculto', 'errada');
        tocarSom('erro');
    }
    clienteEntrega.className = `cliente cliente-entrega ${acertou ? 'feliz' : 'triste'}`;

    moedaGanha.textContent = acertou ? `+${10 + ultimaGorjeta + ultimoBonusMateria} 🪙` : '+0 🪙';
    const ultimoPedido = indiceAtual >= filaDeClientes.length - 1;
    btnProximo.textContent = ultimoPedido
        ? (moedas >= metaMoedas ? 'Próximo dia' : 'Tentar dia')
        : 'Próximo cliente';
    mostrarTela('entrega');
}
