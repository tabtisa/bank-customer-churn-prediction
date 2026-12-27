const { Cliente } = require('../models');

async function listarClientes(pagina = 1, limite = 20) {
    const offset = (pagina - 1) * limite;

    const { count, rows } = await Cliente.findAndCountAll({
        limit: limite,
        offset,
        order: [['id', 'ASC']]
    });

    return {
        total: count,
        pagina,
        limite,
        totalPaginas: Math.ceil(count / limite),
        clientes: rows
    };
}

async function buscarCliente(id) {
    return Cliente.findByPk(id);
}

async function resumirClientes() {
    const total = await Cliente.count();

    const ativos = await Cliente.count({
        where: { clienteAtivo: 1 }
    });

    const perdidos = await Cliente.count({
        where: { churn: 1 }
    });

    const retidos = await Cliente.count({
        where: { churn: 0 }
    });

    return {
        totalClientes: total,
        clientesAtivos: ativos,
        clientesPerdidos: perdidos,
        clientesRetidos: retidos,
        taxaChurn: total ? perdidos / total : 0,
        taxaRetencao: total ? retidos / total : 0
    };
}

module.exports = {
    listarClientes,
    buscarCliente,
    resumirClientes
};