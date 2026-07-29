const {DataTypes}=require("sequelize");

const sequelize =
require("../config/database");


const StockAdjustment =
sequelize.define(
"StockAdjustment",
{

id:{
    type:DataTypes.INTEGER,
    autoIncrement:true,
    primaryKey:true
},


medicineId:{
    type:DataTypes.INTEGER,
    allowNull:false
},


oldQuantity:{
    type:DataTypes.INTEGER,
    allowNull:false
},


newQuantity:{
    type:DataTypes.INTEGER,
    allowNull:false
},


difference:{
    type:DataTypes.INTEGER,
    allowNull:false
},


reason:{
    type:DataTypes.STRING,
    allowNull:false
},


createdBy:{
    type:DataTypes.INTEGER,
    allowNull:false
}


},
{

tableName:"stock_adjustments",

timestamps:true

}
);


module.exports =
StockAdjustment;