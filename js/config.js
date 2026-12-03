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
    logica: 'Lógica',
    historia: 'História',
    artes: 'Artes',
    ingles: 'Inglês'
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
