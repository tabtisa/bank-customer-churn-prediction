const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EstrategiaRetencao = sequelize.define('EstrategiaRetencao', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    previsaoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    estrategia: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    dataRecomendacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'estrategias_retencao',
    underscored: true,
    timestamps: true
});

module.exports = EstrategiaRetencao;