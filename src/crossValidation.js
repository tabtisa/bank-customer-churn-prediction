
const seedrandom = require('seedrandom');
const ss = require('simple-statistics');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');

function embaralhar(clientes, aleatorio) {
    const lista = [...clientes];

    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(aleatorio() * (i + 1));

        [lista[i], lista[j]] = [lista[j], lista[i]];
    }

    return lista;
}

function criarFolds(clientes, k = 5, semente = 42) {
    const aleatorio = seedrandom(String(semente));

    const retidos = embaralhar(
        clientes.filter(cliente => cliente.churn === 0),
        aleatorio
    );

    const perdidos = embaralhar(
        clientes.filter(cliente => cliente.churn === 1),
        aleatorio
    );

    const folds = Array.from({ length: k }, () => []);

    retidos.forEach((cliente, i) => {
        folds[i % k].push(cliente);
    });

    perdidos.forEach((cliente, i) => {
        folds[i % k].push(cliente);
    });

    return folds.map(fold =>
        embaralhar(fold, aleatorio)
    );
}

function separarFold(folds, indice) {
    const validacao = folds[indice];

    const treino = folds
        .filter((_, i) => i !== indice)
        .flat();

    return { treino, validacao };
}

function resumirMetricas(resultados) {
    const resumo = {};

    for (const metrica of Object.keys(resultados[0])) {
        const valores = resultados.map(
            resultado => resultado[metrica]
        );

        resumo[metrica] = {
            media: ss.mean(valores),
            desvio: ss.sampleStandardDeviation(valores)
        };
    }

    return resumo;
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());

    const { treino } = dividirDados(validos);

    const folds = criarFolds(treino);

    const tabela = folds.map((fold, i) => {
        const dados = separarFold(folds, i);

        const perdidos = fold.filter(
            cliente => cliente.churn === 1
        ).length;

        return {
            fold: i + 1,
            treino: dados.treino.length,
            validacao: fold.length,
            retidos: fold.length - perdidos,
            perdidos,
            churn: (
                perdidos / fold.length * 100
            ).toFixed(2).replace('.', ',') + '%'
        };
    });

    console.log('\n===== VALIDAÇÃO CRUZADA =====');
    console.table(tabela);
}

module.exports = {
    criarFolds,
    separarFold,
    resumirMetricas
};
