const {DataTypes}=require("sequelize");

const sequelize =
require("../config/database");


const Medicine =
sequelize.define(
"Medicine",
{


id:{
    type:DataTypes.INTEGER,
    autoIncrement:true,
    primaryKey:true
},


name:{
    type:DataTypes.STRING,
    allowNull:false
},


genericName:{
    type:DataTypes.STRING,
    allowNull:false
},


manufacturer:{
    type:DataTypes.STRING
},


batchNumber:{
    type:DataTypes.STRING,
    allowNull:false
},


quantity:{
    type:DataTypes.INTEGER,
    defaultValue:0
},


unit:{
    type:DataTypes.STRING,
    defaultValue:"piece"
},


purchasePrice:{
    type:DataTypes.DECIMAL(10,2),
    allowNull:false
},


sellingPrice:{
    type:DataTypes.DECIMAL(10,2),
    allowNull:false
},


manufactureDate:{
    type:DataTypes.DATEONLY
},


expiryDate:{
    type:DataTypes.DATEONLY,
    allowNull:false
},


description:{
    type:DataTypes.TEXT
},


status:{
    type:DataTypes.ENUM(
        "active",
        "inactive"
    ),
    defaultValue:"active"
},


categoryId:{
    type:DataTypes.INTEGER
}


},
{

tableName:"medicines",

timestamps:true

});


module.exports = Medicine;