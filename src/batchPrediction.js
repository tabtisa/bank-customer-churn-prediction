
const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { transformarCliente } = require('./featureEngineering');

const {
    preverProbabilidadesFloresta
} = require('./randomForest');

function preverEmLote(clientes, modelo) {
    const dados = clientes.map(transformarCliente);

    const probabilidades = preverProbabilidadesFloresta(
        dados, modelo
    );

    return clientes.map((cliente, i) => {
        const probabilidade = probabilidades[i];

        const classificacao =
            probabilidade >= modelo.limiteClassificacao ? 1 : 0;

        return {
            ...cliente,
            probabilidade,
            classificacao
        };
    });
}

if (require.main === module) {
    const modelo = carregarModelo();

    const { validos } = validarDados(prepararDados());
    const { treino } = dividirDados(validos);

    console.time('Tempo de previsão');

    const resultados = preverEmLote(treino, modelo);

    console.timeEnd('Tempo de previsão');

    const propensos = resultados.filter(
        cliente => cliente.classificacao === 1
    );

    const retidos = resultados.filter(
        cliente => cliente.classificacao === 0
    );

    console.log('\n===== PREVISÃO EM LOTE =====');
    console.log('Clientes analisados:', resultados.length);
    console.log('Propensos ao abandono:', propensos.length);
    console.log('Provável retenção:', retidos.length);

    const ranking = [...resultados].sort(
        (a, b) => b.probabilidade - a.probabilidade
    );

    console.log('\n===== 10 MAIORES RISCOS =====');

    console.table(ranking.slice(0, 10).map(cliente => ({
        idade: cliente.idade,
        pais: cliente.pais,
        saldo: cliente.saldo.toFixed(2),
        produtos: cliente.quantidadeProdutos,
        probabilidade: (
            cliente.probabilidade * 100
        ).toFixed(2).replace('.', ',') + '%',
        classificacao: cliente.classificacao
    })));
}

module.exports = { preverEmLote };
