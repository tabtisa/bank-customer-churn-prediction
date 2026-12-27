const {
    sequelize,
    Cliente,
    Modelo,
    Previsao,
    EstrategiaRetencao
} = require('./models');

async function validarBanco() {
    try {
        await sequelize.authenticate();

        const totalClientes = await Cliente.count();
        const totalModelos = await Modelo.count();
        const totalPrevisoes = await Previsao.count();
        const totalEstrategias = await EstrategiaRetencao.count();

        console.log('\n===== REGISTROS DO BANCO =====');
        console.log('Clientes:', totalClientes);
        console.log('Modelos:', totalModelos);
        console.log('Previsões:', totalPrevisoes);
        console.log('Estratégias:', totalEstrategias);

        const segmentos = await Previsao.findAll({
            attributes: [
                'risco',
                [sequelize.fn('COUNT', sequelize.col('id')), 'total']
            ],
            group: ['risco'],
            raw: true
        });

        console.log('\n===== SEGMENTAÇÃO DE RISCO =====');

        segmentos.forEach(segmento => {
            const percentual = Number(segmento.total) / totalPrevisoes * 100;

            console.log(
                segmento.risco + ':',
                segmento.total,
                '(' + percentual.toFixed(2).replace('.', ',') + '%)'
            );
        });

        const previsoesComEstrategia = await Previsao.count({
            include: [{
                model: EstrategiaRetencao,
                required: true
            }]
        });

        const clientesAnalisados = await Previsao.count({
            distinct: true,
            col: 'clienteId'
        });

        console.log('\n===== VALIDAÇÃO DOS RELACIONAMENTOS =====');
        console.log('Clientes analisados:', clientesAnalisados);
        console.log('Previsões com estratégia:', previsoesComEstrategia);
        console.log('Previsões sem estratégia:',
            totalPrevisoes - previsoesComEstrategia);

        if (
            totalClientes !== 10000 ||
            totalModelos !== 1 ||
            totalPrevisoes !== 8000 ||
            clientesAnalisados !== 8000 ||
            totalEstrategias !== 8000 ||
            previsoesComEstrategia !== totalPrevisoes
        ) {
            throw new Error('Foram encontradas divergências no banco.');
        }

        console.log('\nBanco de dados validado com sucesso.');

    } catch (erro) {
        console.error('Erro na validação:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

validarBanco();