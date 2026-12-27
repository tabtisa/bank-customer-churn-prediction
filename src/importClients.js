const { sequelize, Cliente } = require('./models');
const { prepararDados } = require('./preprocessData');
const { validarDados } = require('./validateData');

async function importarClientes() {
    try {
        await sequelize.authenticate();

        const dados = prepararDados();
        const { validos } = validarDados(dados);

        const clientes = validos.map(cliente => ({
            codigoCliente: cliente.id,
            pontuacaoCredito: cliente.pontuacaoCredito,
            pais: cliente.pais,
            genero: cliente.genero,
            idade: cliente.idade,
            tempoRelacionamento: cliente.tempoRelacionamento,
            saldo: cliente.saldo,
            quantidadeProdutos: cliente.quantidadeProdutos,
            possuiCartao: cliente.possuiCartao,
            clienteAtivo: cliente.clienteAtivo,
            salarioEstimado: cliente.salarioEstimado,
            churn: cliente.churn
        }));

        await sequelize.transaction(async transacao => {
            for (let i = 0; i < clientes.length; i += 1000) {
                const lote = clientes.slice(i, i + 1000);

                await Cliente.bulkCreate(lote, {
                    ignoreDuplicates: true,
                    validate: true,
                    transaction: transacao
                });

                console.log('Registros processados:',
                    Math.min(i + 1000, clientes.length));
            }
        });

        const total = await Cliente.count();

        console.log('\n===== IMPORTAÇÃO DE CLIENTES =====');
        console.log('Registros válidos:', validos.length);
        console.log('Clientes no banco:', total);
        console.log('Importação finalizada com sucesso.');

    } catch (erro) {
        console.error('Erro na importação:', erro.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

importarClientes();