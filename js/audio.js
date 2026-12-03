'use strict';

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

function alternarSom() {
    somAtivo = !somAtivo;
    salvarDado('edupizzaria_som', somAtivo);
    btnSom.textContent = `Som: ${somAtivo ? 'ligado' : 'desligado'}`;
    if (somAtivo) tocarSom('colocar');
}
