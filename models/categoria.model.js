const { DataTypes } = require('sequelize');
const bd = require('../config/database');

const Categoria = bd.define('categoria', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  nome: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = Categoria;
