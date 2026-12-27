const { sequelize, Cliente, Modelo, Previsao } = require('./models');
const { carregarModelo } = require('./loadModel');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');
const { dividirDados } = require('./splitData');
const { preverEmLote } = require('./batchPrediction');
const { segmentarClientes } = require('./riskSegmentation');

async function salvarPrevisoes() {
    try {
        await sequelize.authenticate();

        const modelo = carregarModelo();

        const modeloBanco = await Modelo.findOne({
            where: {
                algoritmo: 'Random Forest',
                versao: modelo.versao
            }
        });

        if (!modeloBanco) {
            throw new Error('Modelo não encontrado no banco.');
        }

        if (modeloBanco.limiteClassificacao !== modelo.limiteClassificacao) {
            throw new Error('Limite de classificação divergente.');
        }

        const { validos } = validarDados(prepararDados());
        const { treino } = dividirDados(validos);

        const previsoes = preverEmLote(treino, modelo);
        const segmentos = segmentarClientes(previsoes);

        const clientesBanco = await Cliente.findAll({
            attributes: ['id', 'codigoCliente'],
            raw: true
        });

        const mapaClientes = new Map(
            clientesBanco.map(cliente => [
                cliente.codigoCliente, cliente.id
            ])
        );

        const dataPrevisao = new Date();

        const registros = segmentos.map(cliente => {
            const clienteId = mapaClientes.get(cliente.id);

            if (!clienteId) {
                throw new Error('Cliente não encontrado: ' + cliente.id);
            }

            return {
                clienteId,
                modeloId: modeloBanco.id,
                scoreChurn: cliente.probabilidade,
                classificacao: cliente.classificacao,
                risco: cliente.risco,
                dataPrevisao
            };
        });

        await sequelize.transaction(async transacao => {
            for (let i = 0; i < registros.length; i += 1000) {
                const lote = registros.slice(i, i + 1000);

                await Previsao.bulkCreate(lote, {
                    validate: true,
                    transaction: transacao
                });

                console.log('Previsões processadas:',
                    Math.min(i + 1000, registros.length));
            }
        });

        const total = await Previsao.count();

        console.log('\n===== PREVISÕES ARMAZENADAS =====');
        console.log('Modelo:', modeloBanco.algoritmo);
        console.log('Versão:', modeloBanco.versao);
        console.log('Novas previsões:', registros.length);
        console.log('Total no banco:', total);
        console.log('Previsões armazenadas com sucesso.');

    } catch (erro) {
        console.error('Erro:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

salvarPrevisoes();