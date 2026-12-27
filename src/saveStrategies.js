const {
    sequelize,
    Cliente,
    Previsao,
    EstrategiaRetencao
} = require('./models');

const { definirEstrategia } = require('./retentionStrategy');

async function salvarEstrategias() {
    try {
        await sequelize.authenticate();

        const previsoes = await Previsao.findAll({
            include: [Cliente, EstrategiaRetencao]
        });

        const registros = previsoes
            .filter(previsao => !previsao.EstrategiaRetencao)
            .map(previsao => {
                const cliente = {
                    ...previsao.Cliente.get({ plain: true }),
                    risco: previsao.risco,
                    probabilidade: previsao.scoreChurn
                };

                return {
                    previsaoId: previsao.id,
                    estrategia: definirEstrategia(cliente),
                    dataRecomendacao: new Date()
                };
            });

        await sequelize.transaction(async transacao => {
            for (let i = 0; i < registros.length; i += 1000) {
                const lote = registros.slice(i, i + 1000);

                await EstrategiaRetencao.bulkCreate(lote, {
                    validate: true,
                    ignoreDuplicates: true,
                    transaction: transacao
                });

                console.log('Estratégias processadas:',
                    Math.min(i + 1000, registros.length));
            }
        });

        const total = await EstrategiaRetencao.count();

        console.log('\n===== ESTRATÉGIAS DE RETENÇÃO =====');
        console.log('Previsões analisadas:', previsoes.length);
        console.log('Estratégias preparadas:', registros.length);
        console.log('Estratégias no banco:', total);
        console.log('Processamento finalizado com sucesso.');

    } catch (erro) {
        console.error('Erro:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

salvarEstrategias();