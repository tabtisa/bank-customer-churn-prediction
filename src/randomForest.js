
const { RandomForestClassifier } = require('ml-random-forest');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');
const { converterMatriz } = require('./decisionTree');

const {
    matrizConfusao,
    calcularMetricas,
    exibirMetricas
} = require('./modelMetrics');

function treinarFloresta(X, y) {
    const variaveis = Object.keys(X[0]);
    const matriz = converterMatriz(X, variaveis);

    const floresta = new RandomForestClassifier({
        seed: 42,
        nEstimators: 30,
        maxFeatures: 0.7,
        replacement: false,
        useSampleBagging: true,
        treeOptions: {
            gainFunction: 'gini',
            maxDepth: 6,
            minNumSamples: 20
        }
    });

    floresta.train(matriz, y);

    return { floresta, variaveis };
}

function preverFloresta(clientes, modelo) {
    const matriz = converterMatriz(
        clientes, modelo.variaveis
    );

    return modelo.floresta.predict(matriz);
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());

    const divisao = dividirDados(validos);

    const { treino, teste: validacao } = dividirDados(
        divisao.treino, 0.8, 123
    );

    const dadosTreino = prepararFeatures(treino);
    const dadosValidacao = prepararFeatures(validacao);

    console.log('Treinando Random Forest...');

    console.time('Tempo de treinamento');

    const modelo = treinarFloresta(
        dadosTreino.X, dadosTreino.y
    );

    console.timeEnd('Tempo de treinamento');

    const previsoesTreino = preverFloresta(
        dadosTreino.X, modelo
    );

    const previsoesValidacao = preverFloresta(
        dadosValidacao.X, modelo
    );

    console.log('\nMétricas de treinamento');

    exibirMetricas(
        calcularMetricas(
            dadosTreino.y, previsoesTreino
        )
    );

    console.log('\nMatriz de confusão - Validação');

    console.table(
        matrizConfusao(
            dadosValidacao.y, previsoesValidacao
        )
    );

    console.log('\nMétricas de validação');

    exibirMetricas(
        calcularMetricas(
            dadosValidacao.y, previsoesValidacao
        )
    );
}

function preverProbabilidadesFloresta(clientes, modelo) {
    const matriz = converterMatriz(
        clientes, modelo.variaveis
    );

    return modelo.floresta.predictProbability(matriz, 1);
}
module.exports = {
    treinarFloresta,
    preverFloresta,
    preverProbabilidadesFloresta
};
