const { DataTypes } = require("sequelize");

const sequelize = require("../config/database");


const Sale = sequelize.define(
"Sale",
{

id:{
type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true
},


invoiceNumber:{
type:DataTypes.STRING,
allowNull:false,
unique:true
},


customerId:{
type:DataTypes.INTEGER,
allowNull:true
},


saleDate:{
type:DataTypes.DATE,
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
"completed",
"cancelled"
),
defaultValue:"completed"
}

},
{
tableName:"sales",
timestamps:true
}

);

module.exports = Sale;