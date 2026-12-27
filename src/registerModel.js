const fs = require('fs');
const path = require('path');
const { sequelize, Modelo } = require('./models');

async function registrarModelo() {
    try {
        await sequelize.authenticate();

        const arquivo = path.join(
            __dirname, '..', 'models', 'randomForest.json'
        );

        const dados = JSON.parse(
            fs.readFileSync(arquivo, 'utf8')
        );

        const [modelo, criado] = await Modelo.findOrCreate({
            where: {
                algoritmo: dados.algoritmo,
                versao: dados.versao
            },
            defaults: {
                dataTreinamento: dados.dataTreinamento,
                limiteClassificacao: dados.limiteClassificacao,
                configuracao: dados.configuracao
            }
        });

        console.log('\n===== REGISTRO DO MODELO =====');
        console.log('ID:', modelo.id);
        console.log('Algoritmo:', modelo.algoritmo);
        console.log('Versão:', modelo.versao);
        console.log('Limite de classificação:',
            modelo.limiteClassificacao);

        if (criado) {
            console.log('Modelo registrado com sucesso.');
        } else {
            console.log('Modelo já registrado no banco.');
        }

    } catch (erro) {
        console.error('Erro ao registrar modelo:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

registrarModelo();