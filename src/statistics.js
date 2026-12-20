
const ss = require('simple-statistics');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

function calcularEstatisticas(valores) {
    const media = ss.mean(valores);
    const desvioPadrao = ss.standardDeviation(valores);

    return {
        quantidade: valores.length,
        media: media,
        mediana: ss.median(valores),
        moda: ss.mode(valores),
        minimo: ss.min(valores),
        maximo: ss.max(valores),
        amplitude: ss.max(valores) - ss.min(valores),
        variancia: ss.variance(valores),
        desvioPadrao: desvioPadrao,
        coeficienteVariacao: media !== 0
            ? (desvioPadrao / Math.abs(media)) * 100
            : null,
        primeiroQuartil: ss.quantile(valores, 0.25),
        terceiroQuartil: ss.quantile(valores, 0.75)
    };
}

const dados = prepararDados();
const { validos } = validarDados(dados);

const variaveis = [
    'idade',
    'saldo',
    'pontuacaoCredito',
    'tempoRelacionamento',
    'quantidadeProdutos',
    'salarioEstimado'
];

if (validos.length === 0) {
    throw new Error("Nenhum registro válido encontrado.");
}

console.log("===== ESTATÍSTICA DESCRITIVA =====");

for (const variavel of variaveis) {
    const valores = validos.map(
        cliente => cliente[variavel]
    );

    const estatisticas = calcularEstatisticas(valores);

    console.log(`\n===== ${variavel.toUpperCase()} =====`);

    console.table(estatisticas);
}

module.exports = { calcularEstatisticas };
