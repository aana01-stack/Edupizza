'use strict';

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
