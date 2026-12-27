const sequelize = require('../config/database');

const Cliente = require('./Cliente');
const Modelo = require('./Modelo');
const Previsao = require('./Previsao');
const EstrategiaRetencao = require('./EstrategiaRetencao');

Cliente.hasMany(Previsao, {
    foreignKey: 'clienteId',
    onDelete: 'RESTRICT'
});

Previsao.belongsTo(Cliente, {
    foreignKey: 'clienteId'
});

Modelo.hasMany(Previsao, {
    foreignKey: 'modeloId',
    onDelete: 'RESTRICT'
});

Previsao.belongsTo(Modelo, {
    foreignKey: 'modeloId'
});

Previsao.hasOne(EstrategiaRetencao, {
    foreignKey: 'previsaoId',
    onDelete: 'RESTRICT'
});

EstrategiaRetencao.belongsTo(Previsao, {
    foreignKey: 'previsaoId'
});

module.exports = {
    sequelize,
    Cliente,
    Modelo,
    Previsao,
    EstrategiaRetencao
};