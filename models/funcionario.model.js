const { DataTypes } = require('sequelize');
const bd = require('../config/database');

const Funcionario = bd.define('Funcionario', {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    especialidade: {
        type: DataTypes.STRING,
        allowNull: true
    }
});

module.exports = Funcionario;