'use strict';

const ESPERA_MONTAGEM = 900;
const TEMPO_FORNO = 2000;
const ESPERA_ENTREGA = 700;
let diaAtual = 1;
let metaMoedas = 30;

const TIPOS_TOPPING = {
    '🍅': 'tomate',
    '🧀': 'queijo',
    '🍄': 'cogumelo',
    '🍕': 'pepperoni',
    '🍍': 'abacaxi'
};

const telas = {
    menu: document.getElementById('tela-menu'),
    cliente: document.getElementById('tela-cliente'),
    cozinha: document.getElementById('tela-cozinha'),
    forno: document.getElementById('tela-forno'),
    entrega: document.getElementById('tela-entrega')
};

const balaoCliente = document.getElementById('balao-cliente');
const avatarCliente = document.getElementById('avatar-cliente');
const nomeCliente = document.getElementById('nome-cliente');
const metaDia = document.getElementById('meta-dia');
const clientePedido = document.getElementById('cliente-pedido');
const textoPedidoCozinha = document.getElementById('texto-pedido-cozinha');
const containerIngredientes = document.getElementById('ingredientes');
const instrucaoMontagem = document.getElementById('instrucao-montagem');
const fantasmaIngrediente = document.getElementById('ingrediente-fantasma');
const pizza = document.getElementById('pizza');
const pizzaToppings = pizza.querySelector('.pizza-toppings');
const feedback = document.getElementById('feedback');
const forno = document.getElementById('forno');
const pizzaForno = document.getElementById('pizza-forno');
const pizzaEsteira = document.getElementById('pizza-esteira');
const medidorForno = document.querySelector('.medidor');
const barraForno = document.getElementById('barra-forno');
const textoForno = document.getElementById('texto-forno');
const tituloEntrega = document.getElementById('titulo-entrega');
const textoEntrega = document.getElementById('texto-entrega');
const explicacaoEntrega = document.getElementById('explicacao-entrega');
const moedaGanha = document.getElementById('moeda-ganha');
const btnAnotar = document.getElementById('btn-anotar');
const btnProximo = document.getElementById('btn-proximo');

let perguntaAtual = null;
let filaDeClientes = [];
let indiceAtual = 0;
let moedas = 10;
let acertou = false;
let timerForno = null;
let ingredienteSelecionado = null;
let arrasteAtivo = null;

function mostrarTela(nome) {
    Object.values(telas).forEach(tela => tela.classList.remove('ativa'));
    telas[nome].classList.add('ativa');
}

function shuffle(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function atualizarHUD() {
    document.querySelectorAll('.hud-dia-numero').forEach(el => {
        el.textContent = diaAtual;
    });
    document.querySelectorAll('.hud-pedido-numero').forEach(el => {
        el.textContent = indiceAtual + 1;
    });
    document.querySelectorAll('.hud-moedas').forEach(el => {
        el.textContent = moedas;
    });
    metaDia.textContent = `Meta do dia: ${metaMoedas} 🪙`;
}

function iniciarTurno() {
    diaAtual = 1;
    moedas = 10;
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
    atualizarHUD();
    nomeCliente.textContent = `${perguntaAtual.cliente} · ${perguntaAtual.personalidade}`;
    balaoCliente.textContent = perguntaAtual.pergunta;
    avatarCliente.className = `cliente tipo-${(indiceAtual % 4) + 1}`;
    mostrarTela('cliente');
}

function anotarPedido() {
    clientePedido.textContent = `${perguntaAtual.cliente}, ${perguntaAtual.personalidade}, ${perguntaAtual.pedido}.`;
    textoPedidoCozinha.textContent = perguntaAtual.pergunta;
    montarCozinha();
    mostrarTela('cozinha');
}

function limparSelecao() {
    ingredienteSelecionado = null;
    document.querySelectorAll('.btn-ingrediente.selecionado').forEach(botao => {
        botao.classList.remove('selecionado');
    });
    pizza.classList.remove('pizza-selecionada');
}

function selecionarIngrediente(botao) {
    if (botao.disabled) return;
    limparSelecao();
    ingredienteSelecionado = botao;
    botao.classList.add('selecionado');
    pizza.classList.add('pizza-selecionada');
    instrucaoMontagem.textContent = 'Clique na pizza para colocar o ingrediente';
}

function moverFantasma(x, y) {
    fantasmaIngrediente.style.left = `${x}px`;
    fantasmaIngrediente.style.top = `${y}px`;
}

function iniciarArraste(evento) {
    const botao = evento.currentTarget;
    if (botao.disabled) return;
    arrasteAtivo = botao;
    selecionarIngrediente(botao);
    fantasmaIngrediente.textContent = botao.dataset.icone;
    fantasmaIngrediente.style.display = 'flex';
    moverFantasma(evento.clientX, evento.clientY);
    botao.classList.add('arrastando');
}

function moverArraste(evento) {
    if (!arrasteAtivo) return;
    moverFantasma(evento.clientX, evento.clientY);
    const area = pizza.getBoundingClientRect();
    const dentro = evento.clientX >= area.left && evento.clientX <= area.right
        && evento.clientY >= area.top && evento.clientY <= area.bottom;
    pizza.classList.toggle('pizza-alvo', dentro);
}

function limparArraste() {
    arrasteAtivo = null;
    fantasmaIngrediente.style.display = 'none';
    pizza.classList.remove('pizza-alvo');
    document.querySelectorAll('.btn-ingrediente.arrastando').forEach(botao => {
        botao.classList.remove('arrastando');
    });
}

function finalizarArraste(evento) {
    if (!arrasteAtivo) return;
    const botao = arrasteAtivo;
    const area = pizza.getBoundingClientRect();
    const dentro = evento.clientX >= area.left && evento.clientX <= area.right
        && evento.clientY >= area.top && evento.clientY <= area.bottom;
    limparArraste();
    if (dentro) {
        aplicarIngrediente(botao, { x: evento.clientX, y: evento.clientY });
    }
}

function aplicarIngrediente(botao, ponto = null) {
    if (!botao || botao.disabled) return;
    verificarResposta(botao.dataset.opcao, botao, botao.dataset.icone, ponto);
}

function montarCozinha() {
    limparSelecao();
    limparArraste();
    containerIngredientes.innerHTML = '';
    pizzaToppings.innerHTML = '';
    pizza.className = 'pizza pizza-vazia';
    feedback.textContent = '';
    feedback.style.color = '';
    instrucaoMontagem.textContent = 'Arraste um ingrediente até a pizza';

    const opcoes = shuffle(perguntaAtual.opcoes);
    const ingredientes = shuffle(perguntaAtual.ingredientes);

    opcoes.forEach((opcao, indice) => {
        const botao = document.createElement('button');
        botao.className = 'btn-ingrediente';
        botao.draggable = true;
        const icone = ingredientes[indice].split(' ')[0];
        botao.dataset.opcao = opcao;
        botao.dataset.icone = icone;
        const emoji = document.createElement('span');
        emoji.className = 'emoji';
        emoji.textContent = icone;
        const rotulo = document.createElement('span');
        rotulo.className = 'rotulo';
        rotulo.textContent = opcao;
        botao.append(emoji, rotulo);
        botao.addEventListener('pointerdown', iniciarArraste);
        botao.addEventListener('click', () => selecionarIngrediente(botao));
        botao.addEventListener('dragstart', evento => {
            if (botao.disabled) {
                evento.preventDefault();
                return;
            }
            arrasteAtivo = botao;
            selecionarIngrediente(botao);
            evento.dataTransfer.setData('text/plain', botao.dataset.icone);
            evento.dataTransfer.effectAllowed = 'move';
            botao.classList.add('arrastando');
        });
        botao.addEventListener('dragend', limparArraste);
        containerIngredientes.appendChild(botao);
    });
}

function travarIngredientes() {
    document.querySelectorAll('.btn-ingrediente').forEach(botao => {
        botao.disabled = true;
    });
    limparSelecao();
    limparArraste();
}

function adicionarToppings(tipo, ponto) {
    const aneis = [
        { raio: 0, quantidade: 1 },
        { raio: 48, quantidade: 5 },
        { raio: 82, quantidade: 7 }
    ];
    let rotacao = Math.random() * Math.PI * 2;
    if (ponto) {
        const area = pizza.getBoundingClientRect();
        rotacao = Math.atan2(ponto.y - (area.top + area.height / 2), ponto.x - (area.left + area.width / 2));
    }
    let ordem = 0;

    aneis.forEach((anel, indiceAneis) => {
        for (let i = 0; i < anel.quantidade; i++) {
            const angulo = rotacao + (i * Math.PI * 2) / anel.quantidade + (indiceAneis ? Math.PI / anel.quantidade : 0);
            const topping = document.createElement('span');
            topping.className = `topping topping-${tipo}`;
            topping.style.left = `${113 + Math.cos(angulo) * anel.raio - 16}px`;
            topping.style.top = `${113 + Math.sin(angulo) * anel.raio - 16}px`;
            topping.style.animationDelay = `${ordem * 0.045}s`;
            pizzaToppings.appendChild(topping);
            ordem++;
        }
    });
}

function verificarResposta(opcaoEscolhida, botaoClicado, icone, ponto) {
    travarIngredientes();
    acertou = String(opcaoEscolhida) === String(perguntaAtual.correta);

    if (acertou) {
        botaoClicado.classList.add('correto');
        pizza.classList.add('pizza-pronta');
        adicionarToppings(TIPOS_TOPPING[icone] || 'pepperoni', ponto);
        feedback.textContent = 'Delícia! Pizza pronta para o forno.';
        feedback.style.color = '#2e7d32';
        moedas += 10;
        atualizarHUD();
        instrucaoMontagem.textContent = 'Ingrediente colocado! Indo ao forno...';
    } else {
        botaoClicado.classList.add('errado');
        pizza.classList.add('pizza-queimada');
        feedback.textContent = 'Ops! Esse ingrediente queimou a pizza...';
        feedback.style.color = '#c0392b';
        instrucaoMontagem.textContent = 'Ingrediente queimou! Indo ao forno...';
    }

    window.setTimeout(assarPizza, ESPERA_MONTAGEM);
}

function assarPizza() {
    mostrarTela('forno');
    forno.className = 'forno assando';
    medidorForno.classList.remove('quase-pronto');
    pizzaForno.style.backgroundColor = '#f2c14e';
    pizzaEsteira.style.left = '0%';
    pizzaEsteira.style.backgroundColor = '#f2c14e';
    barraForno.style.width = '0%';
    barraForno.style.background = '#4caf50';
    textoForno.textContent = 'Assando...';

    let progresso = 0;
    window.clearInterval(timerForno);
    timerForno = window.setInterval(() => {
        progresso += 4;
        barraForno.style.width = `${progresso}%`;
        pizzaEsteira.style.left = `${progresso}%`;

        let corMassa = '#f2c14e';
        if (progresso >= 75) {
            corMassa = acertou ? '#d9822b' : '#7a4a22';
        } else if (progresso >= 40) {
            corMassa = '#e9a13c';
        }
        pizzaForno.style.backgroundColor = corMassa;
        pizzaEsteira.style.backgroundColor = corMassa;

        if (progresso < 60) {
            barraForno.style.background = '#4caf50';
        } else if (progresso < 85) {
            barraForno.style.background = '#f6b352';
        } else {
            barraForno.style.background = '#e74c3c';
        }
        medidorForno.classList.toggle('quase-pronto', progresso >= 75);
        textoForno.textContent = progresso < 40
            ? 'Assando...'
            : progresso < 75
                ? 'Quase pronto...'
                : 'Fique de olho!';

        if (progresso >= 100) {
            window.clearInterval(timerForno);
            finalizarForno();
        }
    }, TEMPO_FORNO / 25);
}

function finalizarForno() {
    forno.classList.remove('assando');
    medidorForno.classList.remove('quase-pronto');
    barraForno.style.width = '100%';
    pizzaEsteira.style.left = '100%';

    if (acertou) {
        forno.classList.add('pronto');
        pizzaForno.style.backgroundColor = '#f39c12';
        pizzaEsteira.style.backgroundColor = '#f39c12';
        textoForno.textContent = 'Pizza pronta!';
    } else {
        forno.classList.add('queimado');
        pizzaForno.style.backgroundColor = '#333';
        pizzaEsteira.style.backgroundColor = '#333';
        textoForno.textContent = 'Pizza queimada!';
    }
    window.setTimeout(prepararEntrega, ESPERA_ENTREGA);
}

function prepararEntrega() {
    tituloEntrega.textContent = acertou ? 'Pedido entregue!' : 'Pizza queimou!';
    textoEntrega.textContent = acertou
        ? `${perguntaAtual.cliente} adorou a resposta.`
        : `${perguntaAtual.cliente} ficou triste. Tente outro ingrediente!`;
    explicacaoEntrega.textContent = perguntaAtual.explicacao;
    explicacaoEntrega.classList.toggle('correta', acertou);
    explicacaoEntrega.classList.toggle('errada', !acertou);
    moedaGanha.textContent = acertou ? '+10 🪙' : '+0 🪙';
    const ultimoPedido = indiceAtual >= filaDeClientes.length - 1;
    btnProximo.textContent = ultimoPedido
        ? (moedas >= metaMoedas ? 'Próximo dia' : 'Tentar dia')
        : 'Próximo cliente';
    mostrarTela('entrega');
}

function proximoPedido() {
    if (indiceAtual >= filaDeClientes.length - 1) {
        if (moedas >= metaMoedas) {
            diaAtual++;
        }
        iniciarDia();
        return;
    }
    indiceAtual++;
    proximoCliente();
}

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

document.getElementById('btn-iniciar').addEventListener('click', iniciarTurno);
btnAnotar.addEventListener('click', anotarPedido);
btnProximo.addEventListener('click', proximoPedido);
