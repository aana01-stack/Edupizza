'use strict';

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
