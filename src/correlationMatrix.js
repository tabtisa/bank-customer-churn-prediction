
const ss = require('simple-statistics');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

const dados = prepararDados();
const { validos } = validarDados(dados);

const variaveis = [
    'pontuacaoCredito',
    'idade',
    'tempoRelacionamento',
    'saldo',
    'quantidadeProdutos',
    'possuiCartao',
    'clienteAtivo',
    'salarioEstimado',
    'churn'
];

function gerarMatriz(clientes) {
    const matriz = {};

    for (const x of variaveis) {
        matriz[x] = {};

        const valoresX = clientes.map(c => c[x]);

        for (const y of variaveis) {
            const valoresY = clientes.map(c => c[y]);

            if (
                valoresX.length < 2 ||
                ss.standardDeviation(valoresX) === 0 ||
                ss.standardDeviation(valoresY) === 0
            ) {
                matriz[x][y] = null;
                continue;
            }

            matriz[x][y] = ss.sampleCorrelation(
                valoresX, valoresY
            );
        }
    }

    return matriz;
}

const matriz = gerarMatriz(validos);

const tabela = {};

for (const x of variaveis) {
    tabela[x] = {};

    for (const y of variaveis) {
        const valor = matriz[x][y];

        tabela[x][y] = valor === null
            ? 'N/A'
            : valor.toLocaleString('pt-BR', {
                minimumFractionDigits: 4,
                maximumFractionDigits: 4
            });
    }
}

console.log('Matriz de correlação');
console.table(tabela);
