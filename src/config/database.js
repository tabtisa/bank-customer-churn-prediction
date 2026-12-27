require('dotenv').config({ quiet: true });

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: 'postgres',
        logging: false
    }
);

async function testarConexao() {
    try {
        await sequelize.authenticate();
        console.log('Conexão com PostgreSQL realizada com sucesso.');
    } catch (erro) {
        console.error('Erro na conexão:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

if (require.main === module) {
    testarConexao();
}

module.exports = sequelize;