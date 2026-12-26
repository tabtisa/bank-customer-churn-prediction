
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const {
    treinarFloresta,
    preverProbabilidadesFloresta
} = require('./randomForest');

const { calcularMetricas } = require('./modelMetrics');

const { validos } = validarDados(prepararDados());

const { treino } = dividirDados(validos);

const {
    treino: desenvolvimento,
    teste: validacao
} = dividirDados(treino, 0.8, 123);

const dadosTreino = prepararFeatures(desenvolvimento);
const dadosValidacao = prepararFeatures(validacao);

console.log('\n===== ANÁLISE DE LIMITES =====');
console.log('Clientes de treinamento:', desenvolvimento.length);
console.log('Clientes de validação:', validacao.length);

console.time('Tempo de treinamento');

const modelo = treinarFloresta(
    dadosTreino.X,
    dadosTreino.y
);

console.timeEnd('Tempo de treinamento');

const probabilidades = preverProbabilidadesFloresta(
    dadosValidacao.X,
    modelo
);

const limites = [
    0.10, 0.15, 0.20, 0.25, 0.30,
    0.35, 0.40, 0.45, 0.50,
    0.55, 0.60
];

const resultados = limites.map(limite => {
    const previsoes = probabilidades.map(
        probabilidade => probabilidade >= limite ? 1 : 0
    );

    const metricas = calcularMetricas(
        dadosValidacao.y,
        previsoes
    );

    return {
        limite,
        ...metricas
    };
});

console.table(resultados.map(resultado => ({
    limite: resultado.limite.toFixed(2),
    acuracia: resultado.acuracia.toFixed(4),
    precisao: resultado.precisao.toFixed(4),
    recall: resultado.recall.toFixed(4),
    f1Score: resultado.f1Score.toFixed(4),
    especificidade: resultado.especificidade.toFixed(4)
})));

const melhor = [...resultados].sort(
    (a, b) => b.f1Score - a.f1Score
)[0];

console.log('\n===== MELHOR LIMITE POR F1-SCORE =====');
console.log('Limite:', melhor.limite);
console.log('Recall:', melhor.recall.toFixed(4));
console.log('Precisão:', melhor.precisao.toFixed(4));
console.log('F1-Score:', melhor.f1Score.toFixed(4));
