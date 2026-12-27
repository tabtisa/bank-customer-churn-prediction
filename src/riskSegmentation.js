const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');

function classificarRisco(probabilidade) {
    if (probabilidade < 0.1) {
        return 'Baixo';
    }

    if (probabilidade < 0.3) {
        return 'Moderado';
    }

    if (probabilidade < 0.5) {
        return 'Alto';
    }

    return 'Crítico';
}

function segmentarClientes(clientes) {
    return clientes.map(cliente => ({
        ...cliente,
        risco: classificarRisco(cliente.probabilidade)
    }));
}

function resumirSegmentos(clientes) {
    const segmentos = ['Baixo', 'Moderado', 'Alto', 'Crítico'];

    return segmentos.map(risco => {
        const grupo = clientes.filter(cliente => cliente.risco === risco);
        const percentual = clientes.length
            ? grupo.length / clientes.length * 100
            : 0;

        return {
            risco,
            quantidade: grupo.length,
            percentual: percentual.toFixed(2).replace('.', ',') + '%'
        };
    });
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);

    console.log('\n===== SEGMENTAÇÃO DE RISCO =====');
    console.log('Clientes analisados:', clientes.length);

    console.table(resumirSegmentos(clientes));
}

module.exports = {
    classificarRisco,
    segmentarClientes,
    resumirSegmentos
};