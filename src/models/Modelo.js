const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Modelo = sequelize.define('Modelo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    algoritmo: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    versao: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    dataTreinamento: {
        type: DataTypes.DATE,
        allowNull: false
    },
    limiteClassificacao: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        validate: {
            min: 0,
            max: 1
        }
    },
    configuracao: {
        type: DataTypes.JSONB,
        allowNull: false
    }
}, {
    tableName: 'modelos',
    underscored: true,
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['algoritmo', 'versao']
        }
    ]
});

module.exports = Modelo;