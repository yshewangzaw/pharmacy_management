const {DataTypes}=require("sequelize");
const sequelize=require("../config/database");


const PurchaseItem = sequelize.define(
"PurchaseItem",
{


id:{
type:DataTypes.INTEGER,
autoIncrement:true,
primaryKey:true
},


purchaseId:{
type:DataTypes.INTEGER,
allowNull:false
},


medicineId:{
type:DataTypes.INTEGER,
allowNull:false
},


quantity:{
type:DataTypes.INTEGER,
allowNull:false
},


unitPrice:{
type:DataTypes.DECIMAL(10,2),
allowNull:false
},


subtotal:{
type:DataTypes.DECIMAL(10,2),
allowNull:false
}


},

{

tableName:"purchase_items",

timestamps:true

}

);


module.exports=PurchaseItem;