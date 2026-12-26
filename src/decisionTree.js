
const { DecisionTreeClassifier } = require('ml-cart');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const {
    matrizConfusao,
    calcularMetricas,
    exibirMetricas
} = require('./modelMetrics');

function converterMatriz(clientes, variaveis) {
    return clientes.map(cliente =>
        variaveis.map(variavel => cliente[variavel])
    );
}

function treinarArvore(X, y, minAmostras = 20) {
    const variaveis = Object.keys(X[0]);
    const matriz = converterMatriz(X, variaveis);

    const arvore = new DecisionTreeClassifier({
        gainFunction: 'gini',
        maxDepth: 8,
        minNumSamples: minAmostras
    });

    arvore.train(matriz, y);

    return { arvore, variaveis };
}

function preverArvore(clientes, modelo) {
    const matriz = converterMatriz(
        clientes, modelo.variaveis
    );

    return modelo.arvore.predict(matriz);
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());

    const divisao = dividirDados(validos);

    const { treino, teste: validacao } = dividirDados(
        divisao.treino, 0.8, 123
    );

    const dadosTreino = prepararFeatures(treino);
    const dadosValidacao = prepararFeatures(validacao);

    console.log('Treinando árvore de decisão...');

    const modelo = treinarArvore(clientes, resultados, 1);(
        dadosTreino.X, dadosTreino.y
    );

    const previsoesTreino = preverArvore(
        dadosTreino.X, modelo
    );

    const previsoesValidacao = preverArvore(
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


function calcularProbabilidadeArvore(cliente, no) {
    if (no.distribution) {
        const distribuicao = no.distribution;

        if (distribuicao.columns < 2) {
            return 0;
        }

        const probabilidade = distribuicao.get(0, 1);

        if (!Number.isFinite(probabilidade) ||
            probabilidade < -1e-10 ||
            probabilidade > 1 + 1e-10) {
            throw new Error(
                'Probabilidade inválida na árvore: ' +
                probabilidade
            );
        }

        return Math.max(0, Math.min(1, probabilidade));
    }

    const valor = cliente[no.splitColumn];

    if (valor < no.splitValue) {
        return calcularProbabilidadeArvore(
            cliente, no.left
        );
    }

    return calcularProbabilidadeArvore(
        cliente, no.right
    );
}

function preverProbabilidadesArvore(clientes, modelo) {
    const matriz = converterMatriz(
        clientes, modelo.variaveis
    );

    const raiz = modelo.arvore.toJSON().root;

    return matriz.map(cliente =>
        calcularProbabilidadeArvore(cliente, raiz)
    );
}

module.exports = {
    converterMatriz,
    treinarArvore,
    preverArvore,
    preverProbabilidadesArvore
};
