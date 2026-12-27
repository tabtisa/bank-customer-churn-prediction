const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codigoCliente: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    pontuacaoCredito: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    pais: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    genero: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    tempoRelacionamento: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    saldo: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false
    },
    quantidadeProdutos: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    possuiCartao: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isIn: [[0, 1]]
        }
    },
    clienteAtivo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isIn: [[0, 1]]
        }
    },
    salarioEstimado: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: false
    },
    churn: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            isIn: [[0, 1]]
        }
    }
}, {
    tableName: 'clientes',
    underscored: true,
    timestamps: true
});

module.exports = Cliente;