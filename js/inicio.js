'use strict';

pizza.addEventListener('dragover', evento => {
    evento.preventDefault();
    evento.dataTransfer.dropEffect = 'move';
    pizza.classList.add('pizza-alvo');
});

pizza.addEventListener('dragleave', () => {
    pizza.classList.remove('pizza-alvo');
});

pizza.addEventListener('drop', evento => {
    evento.preventDefault();
    const botao = arrasteAtivo || ingredienteSelecionado;
    limparArraste();
    if (botao) {
        aplicarIngrediente(botao, { x: evento.clientX, y: evento.clientY });
    }
});

pizza.addEventListener('click', () => {
    if (ingredienteSelecionado) {
        aplicarIngrediente(ingredienteSelecionado);
    }
});

pizza.addEventListener('keydown', evento => {
    if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        if (ingredienteSelecionado) {
            aplicarIngrediente(ingredienteSelecionado);
        }
    }
});

document.addEventListener('pointermove', moverArraste);
document.addEventListener('pointerup', finalizarArraste);
document.addEventListener('pointercancel', limparArraste);

btnIniciar.addEventListener('click', iniciarTurno);
btnAnotar.addEventListener('click', anotarPedido);
btnAssar.addEventListener('click', verificarResposta);
btnPararForno.addEventListener('click', pararAssar);
btnProximo.addEventListener('click', proximoPedido);
btnExplicacao.addEventListener('click', () => {
    explicacaoEntrega.textContent = perguntaAtual.explicacao;
    explicacaoEntrega.classList.remove('oculto');
    btnExplicacao.classList.add('oculto');
});
btnCaderno.addEventListener('click', () => {
    renderizarCaderno();
    renderizarMaterias();
    mostrarTela('caderno');
});
btnVoltarCaderno.addEventListener('click', () => mostrarTela('menu'));
btnLimparErros.addEventListener('click', () => {
    salvarDado('edupizzaria_erros', []);
    renderizarCaderno();
});
btnDecorar.addEventListener('click', () => {
    renderizarDecoracoes();
    renderizarToppings();
    mostrarTela('decorar');
});
btnVoltarDecorar.addEventListener('click', () => mostrarTela('menu'));
btnSom.addEventListener('click', alternarSom);

aplicarDecoracoes();
atualizarMenu();
atualizarHUD();
