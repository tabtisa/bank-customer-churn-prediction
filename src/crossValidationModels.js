const fs = require('fs');
const path = require('path');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const {
    criarFolds,
    separarFold,
    resumirMetricas
} = require('./crossValidation');

const {
    calcularParametros,
    padronizarDados
} = require('./standardization');

const {
    treinarModelo,
    classificar,
    preverProbabilidade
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

function avaliar(reais, previsoes, probabilidades) {
    return {
        ...calcularMetricas(reais, previsoes),
        ...calcularMetricasProbabilidade(reais, probabilidades)
    };
}

const { validos } = validarDados(prepararDados());
const { treino } = dividirDados(validos);

const folds = criarFolds(treino);

const resultados = {
    regressao: [],
    arvore: [],
    floresta: []
};

console.time('Tempo total');

for (let i = 0; i < folds.length; i++) {
    console.log(`\n===== FOLD ${i + 1} =====`);

    const dados = separarFold(folds, i);

    const treinamento = prepararFeatures(dados.treino);
    const validacao = prepararFeatures(dados.validacao);

    const parametros = calcularParametros(treinamento.X);

    const XTreino = padronizarDados(
        treinamento.X, parametros
    );

    const XValidacao = padronizarDados(
        validacao.X, parametros
    );

    console.log('Treinando regressão logística...');

    const regressao = treinarModelo(
        XTreino, treinamento.y
    );

    resultados.regressao.push(avaliar(
        validacao.y,
        XValidacao.map(cliente =>
            classificar(cliente, regressao)
        ),
        XValidacao.map(cliente =>
            preverProbabilidade(cliente, regressao)
        )
    ));

    console.log('Treinando árvore de decisão...');

    const arvore = treinarArvore(
        treinamento.X, treinamento.y
    );

    resultados.arvore.push(avaliar(
        validacao.y,
        preverArvore(validacao.X, arvore),
        preverProbabilidadesArvore(validacao.X, arvore)
    ));

    console.log('Treinando Random Forest...');

    const floresta = treinarFloresta(
        treinamento.X, treinamento.y
    );

    resultados.floresta.push(avaliar(
        validacao.y,
        preverFloresta(validacao.X, floresta),
        preverProbabilidadesFloresta(validacao.X, floresta)
    ));

    console.log(`Fold ${i + 1} concluído.`);
}

function formatar(valor) {
    return valor.toFixed(4).replace('.', ',');
}

const resumo = {
    regressao: resumirMetricas(resultados.regressao),
    arvore: resumirMetricas(resultados.arvore),
    floresta: resumirMetricas(resultados.floresta)
};

const tabela = Object.keys(resumo.regressao).map(metrica => {
    const r = resumo.regressao[metrica];
    const a = resumo.arvore[metrica];
    const f = resumo.floresta[metrica];

    return {
        metrica,
        regressao: `${formatar(r.media)} ± ${formatar(r.desvio)}`,
        arvore: `${formatar(a.media)} ± ${formatar(a.desvio)}`,
        floresta: `${formatar(f.media)} ± ${formatar(f.desvio)}`
    };
});

console.log('\n===== RESULTADOS DA VALIDAÇÃO CRUZADA =====');

console.table(tabela);

console.timeEnd('Tempo total');
const pasta = path.join(__dirname, '..', 'results');

fs.mkdirSync(pasta, { recursive: true });

fs.writeFileSync(
    path.join(pasta, 'crossValidation.json'),
    JSON.stringify({ resultados, resumo }, null, 2)
);

console.log('Resultados salvos com sucesso.');