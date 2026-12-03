# AGENTS.md — EduPizzaria

## Visão geral
Jogo educativo estático em HTML, CSS e JavaScript puro, com visual inspirado em Good Pizza, Great Pizza. O jogador atende clientes, anota o pedido, monta a pizza com a resposta correta, leva ao forno e entrega.

## Estrutura
- `index.html`: telas de menu, cliente, cozinha, forno e entrega.
- `style.css`: arte em CSS puro (cliente, balcão, azulejos, pizza, forno) e animações.
- `tema.css`: camada visual carregada depois de `style.css`, com contornos, cores e acabamentos temáticos.
- `perguntas.js`: banco de perguntas e ingredientes.
- `js/config.js`: constantes, tabelas de ingredientes e referências do DOM.
- `js/estado.js`: estado do jogo e persistência em localStorage.
- `js/audio.js`: efeitos sonoros e alternância de som.
- `js/interface.js`: troca de telas, HUD, menu e medalhas por matéria.
- `js/pedidos.js`: dias, fila de clientes e anotação de pedidos.
- `js/montagem.js`: seleção, arraste, montagem e verificação da resposta.
- `js/forno.js`: assamento, retirada, entrega e gorjeta.
- `js/progresso.js`: paciência, medalhas, caderno de erros e avanço de dia.
- `js/loja.js`: decorações e ingredientes desbloqueáveis.
- `js/inicio.js`: listeners e inicialização da interface.

## Comandos
- Abrir `index.html` no navegador, ou servir a pasta com `python3 -m http.server 8000`.
- Não há build, dependências npm nem backend.

## Convenções
- Manter o jogo funcional sem dependências externas além da fonte Google Fonts.
- Preferir CSS puro a imagens para a arte da pizza, do cliente e do forno.
- Nunca commitar segredos, tokens ou arquivos `.env`.
