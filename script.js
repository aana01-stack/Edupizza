'use strict';

const ESPERA_MONTAGEM = 900;
const TEMPO_FORNO = 2000;
const ESPERA_ENTREGA = 700;

const TIPOS_TOPPING = {
    '🍅': 'tomate',
    '🧀': 'queijo',
    '🍄': 'cogumelo',
    '🍕': 'pepperoni',
    '🍍': 'abacaxi',
    '🧅': 'cebola',
    '🫒': 'azeitona',
    '🫑': 'pimentao',
    '🥓': 'bacon',
    '🍗': 'frango',
    '🌭': 'salsicha',
    '🥬': 'rucula',
    '🐟': 'anchova'
};

const BASE_RECEITA = [
    { id: 'molho', nome: 'Espalhar molho', icone: '🥄', topping: 'tomate' },
    { id: 'queijo', nome: 'Polvilhar queijo', icone: '🧀', topping: 'queijo' }
];

const DECORACOES = [
    { id: 'cartaz', nome: 'Cartaz de novidade', preco: 20 },
    { id: 'mesa', nome: 'Mesa extra', preco: 40 },
    { id: 'uniforme', nome: 'Uniforme azul', preco: 60 },
    { id: 'fliperama', nome: 'Fliperama rosa', preco: 80 }
];

const TOPPINGS_LOJA = [
    { id: 'salsicha', icone: '🌭', nome: 'Salsicha', preco: 10 },
    { id: 'azeitona', icone: '🫒', nome: 'Azeitona', preco: 15 },
    { id: 'bacon', icone: '🥓', nome: 'Bacon', preco: 20 },
    { id: 'rucula', icone: '🥬', nome: 'Rúcula', preco: 25 }
];

const NOMES_MATERIA = {
    matematica: 'Matemática',
    portugues: 'Português',
    ciencia: 'Ciência',
    geografia: 'Geografia',
    logica: 'Lógica'
};

const telas = {
    menu: document.getElementById('tela-menu'),
    caderno: document.getElementById('tela-caderno'),
    decorar: document.getElementById('tela-decorar'),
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
const estadoReceita = document.getElementById('estado-receita');
const baseIngredientes = document.getElementById('base-ingredientes');
const containerIngredientes = document.getElementById('ingredientes');
const extrasIngredientes = document.getElementById('extras-ingredientes');
const btnAssar = document.getElementById('btn-assar');
const instrucaoMontagem = document.getElementById('instrucao-montagem');
const fantasmaIngrediente = document.getElementById('ingrediente-fantasma');
const pizza = document.getElementById('pizza');
const pizzaToppings = pizza.querySelector('.pizza-toppings');
const pizzaShaker = document.getElementById('pizza-shaker');
const feedback = document.getElementById('feedback');
const forno = document.getElementById('forno');
const pizzaForno = document.getElementById('pizza-forno');
const pizzaEsteira = document.getElementById('pizza-esteira');
const medidorForno = document.querySelector('.medidor');
const barraForno = document.getElementById('barra-forno');
const textoForno = document.getElementById('texto-forno');
const btnPararForno = document.getElementById('btn-parar-forno');
const tituloEntrega = document.getElementById('titulo-entrega');
const textoEntrega = document.getElementById('texto-entrega');
const dicaEntrega = document.getElementById('dica-entrega');
const btnExplicacao = document.getElementById('btn-explicacao');
const explicacaoEntrega = document.getElementById('explicacao-entrega');
const moedaGanha = document.getElementById('moeda-ganha');
const clienteEntrega = document.querySelector('.cliente-entrega');
const btnAnotar = document.getElementById('btn-anotar');
const btnProximo = document.getElementById('btn-proximo');
const btnIniciar = document.getElementById('btn-iniciar');
const btnCaderno = document.getElementById('btn-caderno');
const btnDecorar = document.getElementById('btn-decorar');
const btnSom = document.getElementById('btn-som');
const btnVoltarCaderno = document.getElementById('btn-voltar-caderno');
const btnVoltarDecorar = document.getElementById('btn-voltar-decorar');
const btnLimparErros = document.getElementById('btn-limpar-erros');
const listaErros = document.getElementById('lista-erros');
const listaDecoracoes = document.getElementById('lista-decoracoes');
const listaToppings = document.getElementById('lista-toppings');
const materiasLista = document.getElementById('materias-lista');
const moedasDecor = document.getElementById('moedas-decor');
const recordeValor = document.getElementById('recorde-valor');
const medalhasLista = document.getElementById('medalhas-lista');
const materiasMenu = document.getElementById('materias-menu');
const barrasPaciencia = document.querySelectorAll('.paciencia-barra');

const decoracoesNaLoja = {
    cartaz: document.getElementById('decor-cartaz'),
    mesa: document.getElementById('decor-mesa'),
    uniforme: document.getElementById('decor-uniforme'),
    fliperama: document.getElementById('decor-fliperama')
};

function lerDado(chave, padrao) {
    try {
        const bruto = localStorage.getItem(chave);
        return bruto === null ? padrao : JSON.parse(bruto);
    } catch (erro) {
        return padrao;
    }
}

function salvarDado(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
        return;
    }
}

let perguntaAtual = null;
let filaDeClientes = [];
let indiceAtual = 0;
let moedas = 10;
let diaAtual = 1;
let metaMoedas = 30;
let acertou = false;
let respostaCorreta = false;
let progressoForno = 0;
let timerForno = null;
let timerShaker = null;
let ingredienteSelecionado = null;
let arrasteAtivo = null;
let ingredientesNoPrato = [];
let respostasEscolhidas = [];
let respostasNecessarias = [];
let paciencia = 100;
let timerPaciencia = null;
let ultimaGorjeta = 0;
let ultimoBonusMateria = 0;
let contextoAudio = null;
let somAtivo = lerDado('edupizzaria_som', true) !== false;
let moedasGuardadas = Number(lerDado('edupizzaria_moedas', 0)) || 0;
let recorde = Number(lerDado('edupizzaria_recorde', 0)) || 0;
let medalhas = lerDado('edupizzaria_medalhas', []);
let decoracoesCompradas = lerDado('edupizzaria_decoracoes', []);
let acertosPorMateria = lerDado('edupizzaria_acertos_materia', {});
let medalhasMateria = lerDado('edupizzaria_medalhas_materia', []);
let toppingsDesbloqueados = lerDado('edupizzaria_toppings', []);

if (!Array.isArray(medalhas)) medalhas = [];
if (!Array.isArray(decoracoesCompradas)) decoracoesCompradas = [];
if (!Array.isArray(medalhasMateria)) medalhasMateria = [];
if (!Array.isArray(toppingsDesbloqueados)) toppingsDesbloqueados = [];
if (!acertosPorMateria || typeof acertosPorMateria !== 'object') acertosPorMateria = {};

function tocarSom(tipo) {
    if (!somAtivo) return;
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        contextoAudio = contextoAudio || new AudioContextClass();
        if (contextoAudio.state === 'suspended') contextoAudio.resume();
        const agora = contextoAudio.currentTime;
        const configs = {
            sino: { forma: 'sine', inicio: 660, fim: 990, duracao: 0.22 },
            colocar: { forma: 'sine', inicio: 420, fim: 620, duracao: 0.12 },
            acerto: { forma: 'sine', inicio: 520, fim: 880, duracao: 0.28 },
            erro: { forma: 'sawtooth', inicio: 220, fim: 110, duracao: 0.3 },
            moeda: { forma: 'triangle', inicio: 880, fim: 1320, duracao: 0.2 }
        };
        const config = configs[tipo] || configs.colocar;
        const oscilador = contextoAudio.createOscillator();
        const ganho = contextoAudio.createGain();
        oscilador.type = config.forma;
        oscilador.frequency.setValueAtTime(config.inicio, agora);
        oscilador.frequency.exponentialRampToValueAtTime(config.fim, agora + config.duracao);
        ganho.gain.setValueAtTime(0.07, agora);
        ganho.gain.exponentialRampToValueAtTime(0.001, agora + config.duracao);
        oscilador.connect(ganho);
        ganho.connect(contextoAudio.destination);
        oscilador.start(agora);
        oscilador.stop(agora + config.duracao);
    } catch (erro) {
        return;
    }
}

function mostrarTela(nome) {
    Object.values(telas).forEach(tela => tela.classList.remove('ativa'));
    telas[nome].classList.add('ativa');
    if (nome === 'menu') {
        pararPaciencia();
        atualizarMenu();
    }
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

function atualizarMenu() {
    recordeValor.textContent = recorde;
    medalhasLista.textContent = medalhas.length
        ? `Medalhas: ${medalhas.join(', ')}`
        : 'Medalhas: nenhuma';
    materiasMenu.textContent = `Matérias: ${medalhasMateria.length}/${Object.keys(NOMES_MATERIA).length} medalhas`;
    btnSom.textContent = `Som: ${somAtivo ? 'ligado' : 'desligado'}`;
}

function renderizarMaterias() {
    materiasLista.innerHTML = '';
    Object.entries(NOMES_MATERIA).forEach(([tipo, nome]) => {
        const total = Number(acertosPorMateria[tipo]) || 0;
        const temMedalha = medalhasMateria.includes(tipo);
        const cartao = document.createElement('div');
        cartao.className = 'materia-item';
        const titulo = document.createElement('strong');
        titulo.textContent = `${temMedalha ? '🏅 ' : ''}${nome}`;
        const detalhe = document.createElement('span');
        detalhe.textContent = temMedalha
            ? `${total} acertos · medalha conquistada`
            : `${total}/3 acertos para a medalha`;
        cartao.append(titulo, detalhe);
        materiasLista.appendChild(cartao);
    });
}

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
    clientePedido.textContent = `${perguntaAtual.cliente}, ${perguntaAtual.personalidade}, ${perguntaAtual.pedido}. Use ${quantidadeRespostas} ingredientes da resposta.`;
    textoPedidoCozinha.textContent = perguntaAtual.pergunta;
    iniciarPaciencia();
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

function possuiEtapa(id) {
    if (id === 'resposta') return respostasEscolhidas.length >= respostasNecessarias.length;
    return ingredientesNoPrato.some(botao => botao.dataset.id === id);
}

function atualizarEstadoReceita() {
    estadoReceita.innerHTML = '';
    const etapas = [
        { id: 'molho', nome: 'Molho' },
        { id: 'queijo', nome: 'Queijo' },
        { id: 'resposta', nome: `Resposta ${respostasEscolhidas.length}/${respostasNecessarias.length}` }
    ];
    etapas.forEach(etapa => {
        const selo = document.createElement('span');
        const feita = possuiEtapa(etapa.id);
        selo.className = `etapa-receita${feita ? ' feita' : ''}`;
        selo.textContent = `${etapa.nome}${feita ? ' ✓' : ''}`;
        estadoReceita.appendChild(selo);
    });
    btnAssar.disabled = !(possuiEtapa('molho') && possuiEtapa('queijo') && possuiEtapa('resposta'));
}

function atualizarInstrucao() {
    if (!possuiEtapa('molho')) {
        instrucaoMontagem.textContent = 'Comece espalhando o molho';
    } else if (!possuiEtapa('queijo')) {
        instrucaoMontagem.textContent = 'Agora coloque o queijo';
    } else if (!possuiEtapa('resposta')) {
        instrucaoMontagem.textContent = `Escolha ${respostasNecessarias.length} ingredientes da resposta`;
    } else {
        instrucaoMontagem.textContent = 'Pizza montada! Leve ao forno';
    }
}

function criarBotaoIngrediente(container, id, opcao, icone, nome, topping) {
    const botao = document.createElement('button');
    botao.className = 'btn-ingrediente';
    botao.draggable = true;
    botao.dataset.id = id;
    botao.dataset.opcao = opcao;
    botao.dataset.icone = icone;
    botao.dataset.nome = nome;
    botao.dataset.topping = topping;
    botao.setAttribute('aria-label', nome);

    const emoji = document.createElement('span');
    emoji.className = 'emoji';
    emoji.textContent = icone;

    const rotulo = document.createElement('span');
    rotulo.className = 'rotulo';
    rotulo.textContent = id === 'resposta' ? opcao : nome;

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
    container.appendChild(botao);
    return botao;
}

function montarCozinha() {
    limparSelecao();
    limparArraste();
    window.clearTimeout(timerShaker);
    pizzaShaker.classList.remove('ativo');
    baseIngredientes.innerHTML = '';
    containerIngredientes.innerHTML = '';
    extrasIngredientes.innerHTML = '';
    pizzaToppings.innerHTML = '';
    pizza.className = 'pizza pizza-vazia';
    feedback.textContent = '';
    feedback.style.color = '';
    instrucaoMontagem.textContent = 'Monte: molho, queijo e resposta';
    btnAssar.disabled = true;
    ingredientesNoPrato = [];
    respostasEscolhidas = [];
    respostasNecessarias = [perguntaAtual.correta, ...(perguntaAtual.complementos || []).map(indice => perguntaAtual.opcoes[indice])];

    BASE_RECEITA.forEach(item => {
        criarBotaoIngrediente(baseIngredientes, item.id, '', item.icone, item.nome, item.topping);
    });

    shuffle(perguntaAtual.opcoes.map((opcao, indice) => ({ opcao, ingrediente: perguntaAtual.ingredientes[indice] })))
        .forEach(par => {
            const partes = par.ingrediente.split(' ');
            const icone = partes.shift();
            const nome = partes.join(' ');
            const botao = criarBotaoIngrediente(
                containerIngredientes,
                'resposta',
                par.opcao,
                icone,
                nome,
                TIPOS_TOPPING[icone] || 'pepperoni'
            );
            botao.dataset.chave = String(par.opcao);
        });

    TOPPINGS_LOJA.filter(item => toppingsDesbloqueados.includes(item.id)).forEach(item => {
        const botao = criarBotaoIngrediente(
            extrasIngredientes,
            'extra',
            '',
            item.icone,
            item.nome,
            TIPOS_TOPPING[item.icone] || item.id
        );
        botao.dataset.chave = `extra-${item.id}`;
    });

    atualizarEstadoReceita();
    atualizarInstrucao();
}

function adicionarToppings(tipo, ponto, quantidade, origem, chave = '') {
    const aneis = quantidade === 5
        ? [{ raio: 56, quantidade: 5 }]
        : [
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
            topping.dataset.origem = origem;
            topping.dataset.chave = chave;
            topping.style.left = `${113 + Math.cos(angulo) * anel.raio - 16}px`;
            topping.style.top = `${113 + Math.sin(angulo) * anel.raio - 16}px`;
            topping.style.animationDelay = `${ordem * 0.045}s`;
            pizzaToppings.appendChild(topping);
            ordem++;
        }
    });
}

function removerToppings(chave) {
    pizzaToppings.querySelectorAll(`.topping[data-chave="${chave}"]`).forEach(topping => topping.remove());
}

function animarShaker(icone) {
    window.clearTimeout(timerShaker);
    pizzaShaker.textContent = icone;
    pizzaShaker.classList.remove('ativo');
    void pizzaShaker.offsetWidth;
    pizzaShaker.classList.add('ativo');
    timerShaker = window.setTimeout(() => pizzaShaker.classList.remove('ativo'), 620);
}

function aplicarIngrediente(botao, ponto = null) {
    if (!botao || botao.disabled) return;
    const etapa = botao.dataset.id;

    if (etapa === 'resposta') {
        if (respostasEscolhidas.includes(botao)) return;
        if (respostasEscolhidas.length >= respostasNecessarias.length) {
            const antigo = respostasEscolhidas.shift();
            removerToppings(antigo.dataset.chave);
            antigo.classList.remove('colocado', 'correto', 'errado');
            const indiceAntigo = ingredientesNoPrato.indexOf(antigo);
            if (indiceAntigo >= 0) ingredientesNoPrato.splice(indiceAntigo, 1);
        }
        respostasEscolhidas.push(botao);
    } else if (ingredientesNoPrato.includes(botao)) {
        return;
    }

    ingredientesNoPrato.push(botao);
    botao.classList.add('colocado');

    if (etapa === 'molho') {
        pizza.classList.add('com-molho');
    } else if (etapa === 'queijo') {
        pizza.classList.add('com-queijo');
    } else {
        adicionarToppings(botao.dataset.topping, ponto, 13, etapa, botao.dataset.chave);
        animarShaker(botao.dataset.icone);
    }

    limparSelecao();
    limparArraste();
    tocarSom('colocar');
    atualizarEstadoReceita();
    atualizarInstrucao();
}

function travarIngredientes() {
    document.querySelectorAll('.btn-ingrediente').forEach(botao => {
        botao.disabled = true;
    });
    btnAssar.disabled = true;
    limparSelecao();
    limparArraste();
}

function verificarResposta() {
    if (respostasEscolhidas.length !== respostasNecessarias.length) return;
    travarIngredientes();
    const escolhidas = respostasEscolhidas.map(botao => String(botao.dataset.opcao));
    const necessarias = respostasNecessarias.map(String);
    respostaCorreta = necessarias.every(chave => escolhidas.includes(chave));
    acertou = respostaCorreta;
    pizza.classList.remove('pizza-pronta', 'pizza-queimada');

    respostasEscolhidas.forEach(botao => {
        botao.classList.add(necessarias.includes(String(botao.dataset.opcao)) ? 'correto' : 'errado');
    });

    if (respostaCorreta) {
        feedback.textContent = 'Ingredientes certos! Agora espere a pizza dourar no forno.';
        feedback.style.color = '#2e7d32';
        instrucaoMontagem.textContent = 'Resposta anotada! Indo ao forno...';
        tocarSom('acerto');
    } else {
        necessarias.forEach(chave => {
            const botao = [...containerIngredientes.querySelectorAll('.btn-ingrediente')]
                .find(item => String(item.dataset.opcao) === chave);
            if (botao && !respostasEscolhidas.includes(botao)) botao.classList.add('correto');
        });
        feedback.textContent = 'Faltou algum ingrediente da resposta. Vamos assar para conferir!';
        feedback.style.color = '#c0392b';
        instrucaoMontagem.textContent = 'Resposta duvidosa! Indo ao forno...';
        registrarErro(perguntaAtual);
        tocarSom('erro');
    }

    iniciarPaciencia();
    window.setTimeout(assarPizza, ESPERA_MONTAGEM);
}

function assarPizza() {
    mostrarTela('forno');
    forno.className = 'forno assando';
    btnPararForno.disabled = false;
    btnPararForno.textContent = 'Parar de assar';
    medidorForno.classList.remove('quase-pronto');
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
                : 'Pode parar de assar!';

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

function iniciarPaciencia() {
    if (timerPaciencia) return;
    paciencia = 100;
    atualizarPaciencia();
    timerPaciencia = window.setInterval(() => {
        paciencia = Math.max(0, paciencia - 2);
        atualizarPaciencia();
    }, 400);
}

function atualizarPaciencia() {
    barrasPaciencia.forEach(barra => {
        barra.style.width = `${paciencia}%`;
        barra.style.background = paciencia >= 65
            ? '#4caf50'
            : paciencia >= 35
                ? '#f6b352'
                : '#e74c3c';
    });
}

function pararPaciencia() {
    window.clearInterval(timerPaciencia);
    timerPaciencia = null;
}

function calcularGorjeta() {
    if (paciencia >= 60) return 5;
    if (paciencia >= 30) return 2;
    return 0;
}

function registrarAcertoMateria(tipo) {
    acertosPorMateria[tipo] = (Number(acertosPorMateria[tipo]) || 0) + 1;
    salvarDado('edupizzaria_acertos_materia', acertosPorMateria);

    if (acertosPorMateria[tipo] >= 3 && !medalhasMateria.includes(tipo)) {
        medalhasMateria.push(tipo);
        salvarDado('edupizzaria_medalhas_materia', medalhasMateria);
        moedas += 10;
        moedasGuardadas += 10;
        salvarDado('edupizzaria_moedas', moedasGuardadas);
        atualizarHUD();
        tocarSom('moeda');
        return 10;
    }
    return 0;
}

function registrarErro(pergunta) {
    const ids = lerDado('edupizzaria_erros', []);
    const lista = Array.isArray(ids) ? ids : [];
    if (!lista.includes(pergunta.id)) {
        lista.push(pergunta.id);
        salvarDado('edupizzaria_erros', lista);
    }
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
        tituloEntrega.textContent = 'Pizza queimou!';
        textoEntrega.textContent = `${perguntaAtual.cliente} ficou triste. Tente outro ingrediente!`;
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

function medalhaDoDia(dia) {
    if (dia <= 1) return 'Bronze';
    if (dia === 2) return 'Prata';
    return 'Ouro';
}

function proximoPedido() {
    if (indiceAtual >= filaDeClientes.length - 1) {
        if (moedas >= metaMoedas) {
            const medalha = medalhaDoDia(diaAtual);
            if (!medalhas.includes(medalha)) {
                medalhas.push(medalha);
                salvarDado('edupizzaria_medalhas', medalhas);
            }
            if (moedas > recorde) {
                recorde = moedas;
                salvarDado('edupizzaria_recorde', recorde);
            }
            diaAtual++;
        }
        iniciarDia();
        return;
    }
    indiceAtual++;
    proximoCliente();
}

function renderizarCaderno() {
    const ids = lerDado('edupizzaria_erros', []);
    const erros = Array.isArray(ids) ? ids : [];
    listaErros.innerHTML = '';

    if (erros.length === 0) {
        const vazio = document.createElement('p');
        vazio.textContent = 'Nenhum erro registrado. Continue assim!';
        listaErros.appendChild(vazio);
        return;
    }

    erros.forEach(id => {
        const pergunta = bancoDePerguntas.find(item => item.id === id);
        if (!pergunta) return;
        const cartao = document.createElement('div');
        cartao.className = 'erro-item';
        const titulo = document.createElement('strong');
        titulo.textContent = pergunta.pergunta;
        const texto = document.createElement('span');
        texto.textContent = pergunta.explicacao;
        cartao.append(titulo, texto);
        listaErros.appendChild(cartao);
    });
}

function aplicarDecoracoes() {
    Object.entries(decoracoesNaLoja).forEach(([id, elemento]) => {
        elemento.classList.toggle('oculto', !decoracoesCompradas.includes(id));
    });
}

function renderizarDecoracoes() {
    moedasDecor.textContent = moedasGuardadas;
    listaDecoracoes.innerHTML = '';

    DECORACOES.forEach(item => {
        const cartao = document.createElement('div');
        cartao.className = 'decoracao-item';
        const info = document.createElement('div');
        const titulo = document.createElement('strong');
        titulo.textContent = item.nome;
        const detalhe = document.createElement('span');
        detalhe.textContent = `Preço: ${item.preco} moedas`;
        info.append(titulo, detalhe);

        const botao = document.createElement('button');
        const comprada = decoracoesCompradas.includes(item.id);
        botao.className = 'btn-secundario';
        botao.textContent = comprada ? 'Comprado' : 'Comprar';
        botao.disabled = comprada || moedasGuardadas < item.preco;
        botao.addEventListener('click', () => comprarDecoracao(item));

        cartao.append(info, botao);
        listaDecoracoes.appendChild(cartao);
    });
}

function comprarDecoracao(item) {
    if (decoracoesCompradas.includes(item.id) || moedasGuardadas < item.preco) return;
    moedasGuardadas -= item.preco;
    decoracoesCompradas.push(item.id);
    salvarDado('edupizzaria_moedas', moedasGuardadas);
    salvarDado('edupizzaria_decoracoes', decoracoesCompradas);
    aplicarDecoracoes();
    renderizarDecoracoes();
    tocarSom('moeda');
}

function renderizarToppings() {
    moedasDecor.textContent = moedasGuardadas;
    listaToppings.innerHTML = '';

    TOPPINGS_LOJA.forEach(item => {
        const cartao = document.createElement('div');
        cartao.className = 'decoracao-item';
        const info = document.createElement('div');
        const titulo = document.createElement('strong');
        titulo.textContent = `${item.icone} ${item.nome}`;
        const detalhe = document.createElement('span');
        const comprado = toppingsDesbloqueados.includes(item.id);
        detalhe.textContent = comprado ? 'Ingrediente desbloqueado' : `Preço: ${item.preco} moedas`;
        info.append(titulo, detalhe);

        const botao = document.createElement('button');
        botao.className = 'btn-secundario';
        botao.textContent = comprado ? 'Desbloqueado' : 'Desbloquear';
        botao.disabled = comprado || moedasGuardadas < item.preco;
        botao.addEventListener('click', () => comprarTopping(item));

        cartao.append(info, botao);
        listaToppings.appendChild(cartao);
    });
}

function comprarTopping(item) {
    if (toppingsDesbloqueados.includes(item.id) || moedasGuardadas < item.preco) return;
    moedasGuardadas -= item.preco;
    toppingsDesbloqueados.push(item.id);
    salvarDado('edupizzaria_moedas', moedasGuardadas);
    salvarDado('edupizzaria_toppings', toppingsDesbloqueados);
    renderizarToppings();
    tocarSom('moeda');
}

function alternarSom() {
    somAtivo = !somAtivo;
    salvarDado('edupizzaria_som', somAtivo);
    btnSom.textContent = `Som: ${somAtivo ? 'ligado' : 'desligado'}`;
    if (somAtivo) tocarSom('colocar');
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
