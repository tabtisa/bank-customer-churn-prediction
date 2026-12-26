
function matrizConfusao(reais, previstos) {
    let vp = 0;
    let vn = 0;
    let fp = 0;
    let fn = 0;

    if (reais.length !== previstos.length) {
        throw new Error('Quantidade de registros incompatível');
    }

    for (let i = 0; i < reais.length; i++) {
        if (![0, 1].includes(reais[i]) ||
            ![0, 1].includes(previstos[i])) {
            throw new Error('Classificação inválida');
        }

        if (reais[i] === 1 && previstos[i] === 1) {
            vp++;
        } else if (reais[i] === 0 && previstos[i] === 0) {
            vn++;
        } else if (reais[i] === 0 && previstos[i] === 1) {
            fp++;
        } else {
            fn++;
        }
    }

    return { vp, vn, fp, fn };
}

function dividir(numerador, denominador) {
    return denominador === 0 ? 0 : numerador / denominador;
}

function calcularMetricas(reais, previstos) {
    const { vp, vn, fp, fn } = matrizConfusao(reais, previstos);

    const acuracia = dividir(vp + vn, vp + vn + fp + fn);
    const precisao = dividir(vp, vp + fp);
    const recall = dividir(vp, vp + fn);
    const especificidade = dividir(vn, vn + fp);

    const f1Score = dividir(
        2 * precisao * recall,
        precisao + recall
    );

    return {
        acuracia,
        precisao,
        recall,
        especificidade,
        f1Score
    };
}

function exibirMetricas(metricas) {
    console.table(
        Object.entries(metricas).map(([metrica, valor]) => ({
            metrica,
            valor: valor.toFixed(4).replace('.', ',')
        }))
    );
}

if (require.main === module) {
    const reais = [1, 0, 1, 0, 1, 0, 1, 0];
    const previstos = [1, 0, 0, 0, 1, 1, 1, 0];

    console.log('Matriz de confusão');
    console.table(matrizConfusao(reais, previstos));

    console.log('Métricas de avaliação');
    exibirMetricas(calcularMetricas(reais, previstos));
}

module.exports = {
    matrizConfusao,
    calcularMetricas,
    exibirMetricas
};
