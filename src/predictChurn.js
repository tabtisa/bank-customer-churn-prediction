
const { carregarModelo } = require('./loadModel');
const { transformarCliente } = require('./featureEngineering');

const {
    preverProbabilidadesFloresta
} = require('./randomForest');

function preverChurn(cliente, modelo) {
    const dados = transformarCliente(cliente);

    const [probabilidade] = preverProbabilidadesFloresta(
        [dados], modelo
    );

    const classificacao =
        probabilidade >= modelo.limiteClassificacao ? 1 : 0;

    return {
        probabilidade,
        classificacao,
        situacao: classificacao === 1
            ? 'Propenso ao abandono'
            : 'Provável retenção'
    };
}

if (require.main === module) {
    const modelo = carregarModelo();

    const cliente = {
        pontuacaoCredito: 580,
        idade: 52,
        tempoRelacionamento: 3,
        saldo: 85000,
        quantidadeProdutos: 1,
        possuiCartao: 1,
        clienteAtivo: 0,
        salarioEstimado: 75000,
        pais: 'Germany',
        genero: 'Male'
    };

    const resultado = preverChurn(cliente, modelo);

    console.log('\n===== PREVISÃO DE CHURN =====');

    console.log('Probabilidade:', (
        resultado.probabilidade * 100
    ).toFixed(2).replace('.', ',') + '%');

    console.log('Classificação:', resultado.classificacao);
    console.log('Situação:', resultado.situacao);
}

module.exports = { preverChurn };
