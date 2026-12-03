'use strict';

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
        const faltam = respostasNecessarias.length - respostasEscolhidas.length;
        instrucaoMontagem.textContent = respostasEscolhidas.length
            ? `Resposta ${respostasEscolhidas.length}/${respostasNecessarias.length}: faltam ${faltam}. Clique em um colocado para remover.`
            : `Escolha ${respostasNecessarias.length} ingredientes da resposta`;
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

function removerResposta(botao) {
    const indiceEscolha = respostasEscolhidas.indexOf(botao);
    if (indiceEscolha >= 0) respostasEscolhidas.splice(indiceEscolha, 1);
    removerToppings(botao.dataset.chave);
    botao.classList.remove('colocado', 'correto', 'errado');
    const indicePrato = ingredientesNoPrato.indexOf(botao);
    if (indicePrato >= 0) ingredientesNoPrato.splice(indicePrato, 1);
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
    feedback.textContent = '';
    feedback.style.color = '';

    if (etapa === 'resposta') {
        if (respostasEscolhidas.includes(botao)) {
            removerResposta(botao);
            limparSelecao();
            limparArraste();
            atualizarEstadoReceita();
            atualizarInstrucao();
            return;
        }
        if (respostasEscolhidas.length >= respostasNecessarias.length) {
            feedback.textContent = `Você já escolheu ${respostasNecessarias.length}. Clique em um ingrediente colocado e depois na pizza para remover.`;
            feedback.style.color = '#c0392b';
            limparSelecao();
            limparArraste();
            return;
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
