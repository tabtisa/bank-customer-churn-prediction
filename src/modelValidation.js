
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const {
    calcularParametros,
    padronizarDados
} = require('./standardization');

const {
    treinarModelo,
    classificar,
    calcularPerda
} = require('./logisticRegression');

const {
    matrizConfusao,
    calcularMetricas,
    exibirMetricas
} = require('./modelMetrics');

const { validos } = validarDados(prepararDados());

const divisao = dividirDados(validos);

const { treino, teste: validacao } = dividirDados(
    divisao.treino, 0.8, 123
);

const dadosTreino = prepararFeatures(treino);
const dadosValidacao = prepararFeatures(validacao);

const parametros = calcularParametros(dadosTreino.X);

const XTreino = padronizarDados(
    dadosTreino.X, parametros
);

const XValidacao = padronizarDados(
    dadosValidacao.X, parametros
);

console.log('Treinamento:', treino.length);
console.log('Validação:', validacao.length);
console.log('Teste reservado:', divisao.teste.length);

console.log('\nTreinando regressão logística...\n');

const modelo = treinarModelo(XTreino, dadosTreino.y);

const previsoes = XValidacao.map(
    cliente => classificar(cliente, modelo)
);

const baseline = dadosValidacao.y.map(() => 0);

console.log('\nBaseline');
exibirMetricas(
    calcularMetricas(dadosValidacao.y, baseline)
);

console.log('\nMatriz de confusão - Regressão logística');
console.table(
    matrizConfusao(dadosValidacao.y, previsoes)
);

console.log('\nMétricas de validação');
exibirMetricas(
    calcularMetricas(dadosValidacao.y, previsoes)
);

console.log('\nPerda de treinamento:',
    calcularPerda(XTreino, dadosTreino.y, modelo)
        .toFixed(4).replace('.', ',')
);

console.log('Perda de validação:',
    calcularPerda(XValidacao, dadosValidacao.y, modelo)
        .toFixed(4).replace('.', ',')
);
