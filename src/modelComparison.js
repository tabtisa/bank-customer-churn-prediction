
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
    preverProbabilidade,
    classificar
} = require('./logisticRegression');

const {
    treinarArvore,
    preverArvore,
    preverProbabilidadesArvore
} = require('./decisionTree');

const {
    treinarFloresta,
    preverFloresta,
    preverProbabilidadesFloresta
} = require('./randomForest');

const { calcularMetricas } = require('./modelMetrics');

const {
    calcularMetricasProbabilidade
} = require('./probabilityMetrics');

function avaliarModelo(nome, reais, previsoes, probabilidades) {
    const metricas = calcularMetricas(reais, previsoes);

    const metricasProbabilidade =
        calcularMetricasProbabilidade(reais, probabilidades);

    return {
        modelo: nome,
        ...metricas,
        ...metricasProbabilidade
    };
}

const { validos } = validarDados(prepararDados());

const divisao = dividirDados(validos);

const { treino, teste: validacao } = dividirDados(
    divisao.treino, 0.8, 123
);

const dadosTreino = prepararFeatures(treino);
const dadosValidacao = prepararFeatures(validacao);

const resultados = [];

console.log('\nAvaliando baseline...');

resultados.push(avaliarModelo(
    'Baseline',
    dadosValidacao.y,
    dadosValidacao.y.map(() => 0),
    dadosValidacao.y.map(() => 0)
));

console.log('\nTreinando regressão logística...');

const parametros = calcularParametros(dadosTreino.X);

const XTreino = padronizarDados(
    dadosTreino.X, parametros
);

const XValidacao = padronizarDados(
    dadosValidacao.X, parametros
);

const regressao = treinarModelo(
    XTreino, dadosTreino.y
);

resultados.push(avaliarModelo(
    'Regressão logística',
    dadosValidacao.y,
    XValidacao.map(cliente =>
        classificar(cliente, regressao)
    ),
    XValidacao.map(cliente =>
        preverProbabilidade(cliente, regressao)
    )
));

console.log('\nTreinando árvore de decisão...');

const arvore = treinarArvore(
    dadosTreino.X, dadosTreino.y
);

resultados.push(avaliarModelo(
    'Decision Tree',
    dadosValidacao.y,
    preverArvore(dadosValidacao.X, arvore),
    preverProbabilidadesArvore(
        dadosValidacao.X, arvore
    )
));

console.log('\nTreinando Random Forest...');

const floresta = treinarFloresta(
    dadosTreino.X, dadosTreino.y
);

resultados.push(avaliarModelo(
    'Random Forest',
    dadosValidacao.y,
    preverFloresta(dadosValidacao.X, floresta),
    preverProbabilidadesFloresta(
        dadosValidacao.X, floresta
    )
));

const tabela = resultados.map(resultado => {
    const linha = {};

    for (const [chave, valor] of Object.entries(resultado)) {
        linha[chave] = typeof valor === 'number'
            ? valor.toFixed(4).replace('.', ',')
            : valor;
    }

    return linha;
});

console.log('\n===== COMPARAÇÃO DOS MODELOS =====');

console.table(tabela);
