const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Purchase = sequelize.define(
    "Purchase",
    {
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },

        supplierId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },

        invoiceNumber:{
            type:DataTypes.STRING,
            allowNull:false,
            unique:true
        },

        purchaseDate:{
            type:DataTypes.DATEONLY,
            allowNull:false
        },

        totalAmount:{
            type:DataTypes.DECIMAL(10,2),
            allowNull:false
        },

        createdBy:{
            type:DataTypes.INTEGER,
            allowNull:false
        },

        status:{
            type:DataTypes.ENUM(
                "active",
                "inactive"
            ),
            defaultValue:"active"
        }

    },

    {

        tableName:"purchases",

        timestamps:true

    }

);

module.exports = Purchase;