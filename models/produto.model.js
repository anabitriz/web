const { DataTypes } = require("sequelize");
const bd = require("../config/database");

const Produto = bd.define("Produto", {
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = Produto;