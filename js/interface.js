'use strict';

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
