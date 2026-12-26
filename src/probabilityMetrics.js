
function ordenarPrevisoes(reais, probabilidades) {
    if (reais.length !== probabilidades.length) {
        throw new Error('Quantidade de registros incompatível');
    }

    if (reais.length === 0) {
        throw new Error('Nenhum registro informado');
    }

    return reais.map((real, i) => {
        const probabilidade = probabilidades[i];

        if (![0, 1].includes(real)) {
            throw new Error('Classificação inválida');
        }

        if (!Number.isFinite(probabilidade) ||
            probabilidade < 0 || probabilidade > 1) {
            throw new Error('Probabilidade inválida');
        }

        return { real, probabilidade };
    }).sort((a, b) => b.probabilidade - a.probabilidade);
}

function calcularCurvas(reais, probabilidades) {
    const dados = ordenarPrevisoes(reais, probabilidades);

    const positivos = reais.filter(real => real === 1).length;
    const negativos = reais.length - positivos;

    if (positivos === 0 || negativos === 0) {
        throw new Error('As duas classes são necessárias');
    }

    let vp = 0;
    let fp = 0;

    const roc = [{ x: 0, y: 0 }];
    const pr = [{ x: 0, y: 1 }];

    let i = 0;

    while (i < dados.length) {
        const limite = dados[i].probabilidade;

        while (
            i < dados.length &&
            dados[i].probabilidade === limite
        ) {
            if (dados[i].real === 1) {
                vp++;
            } else {
                fp++;
            }

            i++;
        }

        const recall = vp / positivos;
        const precisao = vp / (vp + fp);

        roc.push({
            x: fp / negativos,
            y: recall
        });

        pr.push({
            x: recall,
            y: precisao
        });
    }

    return { roc, pr };
}

function calcularArea(pontos) {
    let area = 0;

    for (let i = 1; i < pontos.length; i++) {
        const anterior = pontos[i - 1];
        const atual = pontos[i];

        const largura = atual.x - anterior.x;
        const altura = (atual.y + anterior.y) / 2;

        area += largura * altura;
    }

    return area;
}

function calcularAveragePrecision(pontos) {
    let area = 0;

    for (let i = 1; i < pontos.length; i++) {
        const recall = pontos[i].x - pontos[i - 1].x;

        area += recall * pontos[i].y;
    }

    return area;
}

function calcularMetricasProbabilidade(reais, probabilidades) {
    const { roc, pr } = calcularCurvas(reais, probabilidades);

    return {
        rocAuc: calcularArea(roc),
        prAuc: calcularArea(pr),
        averagePrecision: calcularAveragePrecision(pr)
    };
}

if (require.main === module) {
    const reais = [1, 0, 1, 0, 1, 0];

    const probabilidades = [
        0.95, 0.20, 0.80, 0.10, 0.70, 0.30
    ];

    const metricas = calcularMetricasProbabilidade(
        reais, probabilidades
    );

    console.table(
        Object.entries(metricas).map(([metrica, valor]) => ({
            metrica,
            valor: valor.toFixed(4).replace('.', ',')
        }))
    );
}

module.exports = {
    calcularCurvas,
    calcularArea,
    calcularAveragePrecision,
    calcularMetricasProbabilidade
};
