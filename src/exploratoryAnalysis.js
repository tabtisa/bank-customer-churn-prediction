
const ss = require('simple-statistics');

const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

function analisarOutliers(valores) {
    const q1 = ss.quantile(valores, 0.25);
    const q3 = ss.quantile(valores, 0.75);

    const iqr = q3 - q1;

    const limiteInferior = q1 - 1.5 * iqr;
    const limiteSuperior = q3 + 1.5 * iqr;

    const outliers = valores.filter(valor =>
        valor < limiteInferior ||
        valor > limiteSuperior
    );

    return {
        q1,
        q3,
        iqr,
        limiteInferior,
        limiteSuperior,
        quantidadeOutliers: outliers.length
    };
}

function analisarDistribuicao(valores) {
    const desvio = ss.standardDeviation(valores);

    return {
        media: ss.mean(valores),
        mediana: ss.median(valores),
        assimetria: valores.length >= 3 && desvio > 0
            ? ss.sampleSkewness(valores)
            : null,
        curtose: valores.length >= 4 && desvio > 0
            ? ss.sampleKurtosis(valores)
            : null,
        ...analisarOutliers(valores)
    };
}

const dados = prepararDados();
const { validos } = validarDados(dados);

if (validos.length === 0) {
    throw new Error("Nenhum registro válido.");
}

const variaveis = [
    'idade',
    'saldo',
    'pontuacaoCredito',
    'tempoRelacionamento',
    'quantidadeProdutos',
    'salarioEstimado'
];

console.log("===== ANÁLISE EXPLORATÓRIA =====");

for (const variavel of variaveis) {
    const valores = validos.map(
        cliente => cliente[variavel]
    );

    console.log(`\n===== ${variavel.toUpperCase()} =====`);

    console.table(analisarDistribuicao(valores));
}

const perdidos = validos.filter(
    cliente => cliente.churn === 1
);

const retidos = validos.filter(
    cliente => cliente.churn === 0
);

const taxaChurn =
    (perdidos.length / validos.length) * 100;

const taxaRetencao =
    (retidos.length / validos.length) * 100;

console.log("\n===== INDICADORES COMERCIAIS =====");

console.table({
    totalClientes: validos.length,
    clientesPerdidos: perdidos.length,
    clientesRetidos: retidos.length,
    taxaChurn: taxaChurn.toFixed(2) + "%",
    taxaRetencao: taxaRetencao.toFixed(2) + "%"
});

function analisarGrupo(clientes) {
    if (clientes.length === 0) {
        return null;
    }

    return {
        quantidade: clientes.length,

        idadeMedia: ss.mean(
            clientes.map(c => c.idade)
        ),

        saldoMedio: ss.mean(
            clientes.map(c => c.saldo)
        ),

        mediaProdutos: ss.mean(
            clientes.map(c => c.quantidadeProdutos)
        ),

        creditoMedio: ss.mean(
            clientes.map(c => c.pontuacaoCredito)
        ),

        salarioMedio: ss.mean(
            clientes.map(c => c.salarioEstimado)
        ),

        percentualAtivos: ss.mean(
            clientes.map(c => c.clienteAtivo)
        ) * 100
    };
}

console.log("\n===== ANÁLISE SEGMENTADA =====");

function formatarNumero(valor, casas = 2) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

function formatarGrupo(grupo) {
    if (grupo === null) {
        return null;
    }

    return {
        quantidade: formatarNumero(grupo.quantidade, 0),
        idadeMedia: formatarNumero(grupo.idadeMedia),
        saldoMedio: formatarNumero(grupo.saldoMedio),
        mediaProdutos: formatarNumero(grupo.mediaProdutos),
        creditoMedio: formatarNumero(grupo.creditoMedio),
        salarioMedio: formatarNumero(grupo.salarioMedio),
        percentualAtivos:
            formatarNumero(grupo.percentualAtivos) + "%"
    };
}

console.table({
    perdidos: formatarGrupo(analisarGrupo(perdidos)),
    retidos: formatarGrupo(analisarGrupo(retidos))
});

module.exports = {
    analisarOutliers,
    analisarDistribuicao,
    analisarGrupo
};
