const fs = require('fs');
const path = require('path');
const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');

const {
    matrizConfusao,
    calcularMetricas,
    exibirMetricas
} = require('./modelMetrics');

const {
    calcularMetricasProbabilidade
} = require('./probabilityMetrics');

const modelo = carregarModelo();

const { validos } = validarDados(prepararDados());
const { teste } = dividirDados(validos);

const resultados = preverEmLote(teste, modelo);

const reais = teste.map(cliente => cliente.churn);

const previstos = resultados.map(
    cliente => cliente.classificacao
);

const probabilidades = resultados.map(
    cliente => cliente.probabilidade
);

const matriz = matrizConfusao(reais, previstos);

const metricas = calcularMetricas(reais, previstos);

const metricasProbabilidade =
    calcularMetricasProbabilidade(reais, probabilidades);

console.log('\n===== AVALIAÇÃO FINAL =====');
console.log('Modelo: Random Forest');
console.log('Clientes avaliados:', teste.length);
console.log('Limite:', modelo.limiteClassificacao);

console.log('\n===== MATRIZ DE CONFUSÃO =====');

console.table([
    {
        real: 'Retenção',
        previstoRetencao: matriz.vn,
        previstoChurn: matriz.fp
    },
    {
        real: 'Churn',
        previstoRetencao: matriz.fn,
        previstoChurn: matriz.vp
    }
]);

console.log('\n===== MÉTRICAS FINAIS =====');

exibirMetricas({
    ...metricas,
    ...metricasProbabilidade
});

const relatorio = {
    modelo: 'Random Forest',
    versao: modelo.versao,
    dataAvaliacao: new Date().toISOString(),
    quantidadeClientes: teste.length,
    limiteClassificacao: modelo.limiteClassificacao,
    matrizConfusao: matriz,
    metricas: {
        ...metricas,
        ...metricasProbabilidade
    }
};

const pasta = path.join(__dirname, '..', 'results');

fs.mkdirSync(pasta, { recursive: true });

fs.writeFileSync(
    path.join(pasta, 'finalEvaluation.json'),
    JSON.stringify(relatorio, null, 2)
);

console.log('\nResultados finais salvos com sucesso.');
console.log('Arquivo: results/finalEvaluation.json');
