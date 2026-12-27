const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Previsao = sequelize.define('Previsao', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    clienteId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    modeloId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    scoreChurn: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        validate: {
            min: 0,
            max: 1
        }
    },
    classificacao: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isIn: [[0, 1]]
        }
    },
    risco: {
        type: DataTypes.ENUM(
            'Baixo',
            'Moderado',
            'Alto',
            'Crítico'
        ),
        allowNull: false
    },
    dataPrevisao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'previsoes',
    underscored: true,
    timestamps: true
});

module.exports = Previsao;