'use strict';

function shuffle(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function iniciarTurno() {
    diaAtual = 1;
    moedas = 10;
    tocarSom('sino');
    iniciarDia();
}

function iniciarDia() {
    metaMoedas = 20 + diaAtual * 10;
    filaDeClientes = shuffle(
        bancoDePerguntas.filter(pergunta => (pergunta.diaMinimo || 1) <= diaAtual)
    ).slice(0, 3);
    indiceAtual = 0;
    atualizarHUD();
    proximoCliente();
}

function proximoCliente() {
    if (indiceAtual >= filaDeClientes.length) {
        mostrarTela('menu');
        return;
    }

    perguntaAtual = filaDeClientes[indiceAtual];
    pararPaciencia();
    paciencia = 100;
    atualizarPaciencia();
    atualizarHUD();
    nomeCliente.textContent = `${perguntaAtual.cliente} · ${perguntaAtual.personalidade}`;
    balaoCliente.textContent = perguntaAtual.pergunta;
    avatarCliente.className = `cliente tipo-${(indiceAtual % 4) + 1}`;
    tocarSom('sino');
    mostrarTela('cliente');
}

function anotarPedido() {
    const quantidadeRespostas = 1 + (perguntaAtual.complementos || []).length;
    const rotulo = quantidadeRespostas === 1 ? 'ingrediente' : 'ingredientes';
    clientePedido.textContent = `${perguntaAtual.cliente}, ${perguntaAtual.personalidade}, ${perguntaAtual.pedido}. Use ${quantidadeRespostas} ${rotulo} da resposta. Para remover, clique em um já colocado.`;
    textoPedidoCozinha.textContent = perguntaAtual.pergunta;
    iniciarPaciencia();
    montarCozinha();
    mostrarTela('cozinha');
}
