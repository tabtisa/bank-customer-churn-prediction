const { sequelize } = require('./models');

async function criarTabelas() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();

        console.log('Tabelas criadas com sucesso.');

        const tabelas = await sequelize
            .getQueryInterface()
            .showAllTables();

        console.log('Tabelas do banco:', tabelas);
    } catch (erro) {
        console.error('Erro ao criar tabelas:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

criarTabelas();