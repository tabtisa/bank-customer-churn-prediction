
const { jStat } = require('jstat');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

const { validos } = validarDados(prepararDados());

function gerarTabela(clientes, variavel) {
    const tabela = {};

    for (const cliente of clientes) {
        const categoria = cliente[variavel];

        if (!tabela[categoria]) {
            tabela[categoria] = [0, 0];
        }

        tabela[categoria][cliente.churn]++;
    }

    return tabela;
}

function calcularAssociacao(tabela) {
    const linhas = Object.values(tabela);

    const retidos = linhas.reduce((soma, l) => soma + l[0], 0);
    const perdidos = linhas.reduce((soma, l) => soma + l[1], 0);

    const total = retidos + perdidos;
    const grausLiberdade = linhas.length - 1;

    if (!retidos || !perdidos || grausLiberdade < 1) {
        return null;
    }

    let quiQuadrado = 0;
    let frequenciaMinima = Infinity;

    for (const linha of linhas) {
        const totalLinha = linha[0] + linha[1];

        const esperados = [
            totalLinha * retidos / total,
            totalLinha * perdidos / total
        ];

        for (let i = 0; i < 2; i++) {
            quiQuadrado += (linha[i] - esperados[i]) ** 2 / esperados[i];

            frequenciaMinima = Math.min(
                frequenciaMinima, esperados[i]
            );
        }
    }

    const pValor = 1 - jStat.chisquare.cdf(
        quiQuadrado, grausLiberdade
    );

    const vCramer = Math.sqrt(quiQuadrado / total);

    return {
        quiQuadrado,
        grausLiberdade,
        pValor,
        vCramer,
        frequenciaMinima
    };
}

function formatar(valor, casas = 4) {
    return valor.toLocaleString('pt-BR', {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas
    });
}

const variaveis = [
    'pais',
    'genero',
    'possuiCartao',
    'clienteAtivo',
    'quantidadeProdutos'
];

const resultados = [];

for (const variavel of variaveis) {
    const tabela = gerarTabela(validos, variavel);
    const resultado = calcularAssociacao(tabela);

    if (!resultado) continue;

    resultados.push({
        variavel,
        ...resultado
    });
}

resultados.sort((a, b) => b.vCramer - a.vCramer);

console.log('Associação entre variáveis e churn');

console.table(resultados.map(r => ({
    variavel: r.variavel,
    quiQuadrado: formatar(r.quiQuadrado),
    grausLiberdade: r.grausLiberdade,
    pValor: r.pValor < 0.0001
        ? '< 0,0001'
        : formatar(r.pValor),
    vCramer: formatar(r.vCramer),
    significativo: r.pValor < 0.05 ? 'Sim' : 'Não',
    frequenciaMinima: formatar(r.frequenciaMinima, 2)
})));
