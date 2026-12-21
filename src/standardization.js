
const ss = require('simple-statistics');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { prepararFeatures } = require('./featureEngineering');

const variaveis = [
    'pontuacaoCredito',
    'idade',
    'tempoRelacionamento',
    'saldo',
    'quantidadeProdutos',
    'salarioEstimado'
];

function calcularParametros(clientes) {
    const parametros = {};

    for (const variavel of variaveis) {
        const valores = clientes.map(c => c[variavel]);

        parametros[variavel] = {
            media: ss.mean(valores),
            desvio: ss.standardDeviation(valores)
        };
    }

    return parametros;
}

function padronizarDados(clientes, parametros) {
    return clientes.map(cliente => {
        const novoCliente = { ...cliente };

        for (const variavel of variaveis) {
            const { media, desvio } = parametros[variavel];

            novoCliente[variavel] = desvio === 0
                ? 0
                : (cliente[variavel] - media) / desvio;
        }

        return novoCliente;
    });
}

if (require.main === module) {
    const { validos } = validarDados(prepararDados());
    const { treino, teste } = dividirDados(validos);

    const dadosTreino = prepararFeatures(treino);
    const dadosTeste = prepararFeatures(teste);

    const parametros = calcularParametros(dadosTreino.X);

    const treinoPadronizado = padronizarDados(
        dadosTreino.X, parametros
    );

    const testePadronizado = padronizarDados(
        dadosTeste.X, parametros
    );

    console.log('Verificação da padronização');

    const resultados = variaveis.map(variavel => {
        const valores = treinoPadronizado.map(c => c[variavel]);

        return {
            variavel,
            media: ss.mean(valores).toFixed(4),
            desvio: ss.standardDeviation(valores).toFixed(4)
        };
    });

    console.table(resultados);

    console.log('Treino:', treinoPadronizado.length);
    console.log('Teste:', testePadronizado.length);
}

module.exports = {
    calcularParametros,
    padronizarDados
};
