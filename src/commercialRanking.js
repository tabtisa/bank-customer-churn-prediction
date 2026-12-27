const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');

function definirPrioridade(risco) {
    const prioridades = {
        'Crítico': 1,
        'Alto': 2,
        'Moderado': 3,
        'Baixo': 4
    };

    return prioridades[risco];
}

function gerarRanking(clientes) {
    const ranking = clientes.map(cliente => ({
        ...cliente,
        prioridade: definirPrioridade(cliente.risco)
    }));

    ranking.sort((a, b) =>
        a.prioridade - b.prioridade ||
        b.probabilidade - a.probabilidade ||
        b.saldo - a.saldo
    );

    return ranking.map((cliente, indice) => ({
        ...cliente,
        posicao: indice + 1
    }));
}

if (require.main === module) {
    const modelo = carregarModelo();
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const previsoes = preverEmLote(treino, modelo);
    const clientes = segmentarClientes(previsoes);
    const ranking = gerarRanking(clientes);

    console.log('\n===== RANKING COMERCIAL =====');
    console.log('Clientes analisados:', ranking.length);

    console.table(ranking.slice(0, 20).map(cliente => ({
        posicao: cliente.posicao,
        idade: cliente.idade,
        pais: cliente.pais,
        saldo: cliente.saldo.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }),
        risco: cliente.risco,
        score: (cliente.probabilidade * 100)
            .toFixed(2).replace('.', ',') + '%',
        prioridade: cliente.prioridade
    })));
}

module.exports = {
    definirPrioridade,
    gerarRanking
};