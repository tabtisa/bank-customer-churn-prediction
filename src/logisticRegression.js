
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const {
    calcularParametros,
    padronizarDados
} = require('./standardization');

function sigmoide(z) {
    return 1 / (1 + Math.exp(-z));
}

function preverProbabilidade(cliente, modelo) {
    let z = modelo.intercepto;

    for (const variavel of modelo.variaveis) {
        z += cliente[variavel] * modelo.pesos[variavel];
    }

    return sigmoide(z);
}

function calcularPerda(X, y, modelo) {
    let perda = 0;

    for (let i = 0; i < X.length; i++) {
        const probabilidade = preverProbabilidade(X[i], modelo);

        const p = Math.max(
            1e-15, Math.min(1 - 1e-15, probabilidade)
        );

        perda -= y[i] * Math.log(p)
            + (1 - y[i]) * Math.log(1 - p);
    }

    return perda / X.length;
}

function treinarModelo(X, y, taxa = 0.1, epocas = 1000) {
    const variaveis = Object.keys(X[0]);
    const pesos = {};

    for (const variavel of variaveis) {
        pesos[variavel] = 0;
    }

    const modelo = {
        variaveis,
        pesos,
        intercepto: 0
    };

    for (let epoca = 0; epoca < epocas; epoca++) {
        const gradientes = {};
        let gradienteIntercepto = 0;

        for (const variavel of variaveis) {
            gradientes[variavel] = 0;
        }

        for (let i = 0; i < X.length; i++) {
            const probabilidade = preverProbabilidade(X[i], modelo);
            const erro = probabilidade - y[i];

            for (const variavel of variaveis) {
                gradientes[variavel] += erro * X[i][variavel];
            }

            gradienteIntercepto += erro;
        }

        for (const variavel of variaveis) {
            modelo.pesos[variavel] -=
                taxa * gradientes[variavel] / X.length;
        }

        modelo.intercepto -=
            taxa * gradienteIntercepto / X.length;

        if ((epoca + 1) % 100 === 0) {
            const perda = calcularPerda(X, y, modelo);

            console.log(
                `Época ${epoca + 1} | Perda: ${
                    perda.toFixed(4).replace('.', ',')
                }`
            );
        }
    }

    return modelo;
}

function classificar(cliente, modelo, limite = 0.5) {
    return preverProbabilidade(cliente, modelo) >= limite
        ? 1 : 0;
}

function calcularAcuracia(previsoes, resultados) {
    let acertos = 0;

    for (let i = 0; i < resultados.length; i++) {
        if (previsoes[i] === resultados[i]) {
            acertos++;
        }
    }

    return acertos / resultados.length;
}

function formatarPercentual(valor) {
    return (valor * 100).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + '%';
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    const { X, y } = prepararFeatures(treino);

    const parametros = calcularParametros(X);
    const dados = padronizarDados(X, parametros);

    console.log('Treinando regressão logística...\n');

    const modelo = treinarModelo(dados, y);

    const previsoes = dados.map(
        cliente => classificar(cliente, modelo)
    );

    const baseline = y.map(() => 0);

    console.log('\nResultados de treinamento');

    console.log('Baseline:',
        formatarPercentual(calcularAcuracia(baseline, y))
    );

    console.log('Regressão logística:',
        formatarPercentual(calcularAcuracia(previsoes, y))
    );

    console.log('\nPesos aprendidos:');

    console.table(
        modelo.variaveis.map(variavel => ({
            variavel,
            peso: modelo.pesos[variavel]
                .toFixed(4).replace('.', ',')
        }))
    );

    console.log('Intercepto:',
        modelo.intercepto.toFixed(4).replace('.', ',')
    );
}

module.exports = {
    sigmoide,
    treinarModelo,
    preverProbabilidade,
    classificar,
    calcularAcuracia,
    calcularPerda
};
