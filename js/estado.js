'use strict';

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
let pizzaQueimou = false;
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
