const {DataTypes}=require("sequelize");
const sequelize=require("../config/database");


const Supplier=sequelize.define(
"Supplier",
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


phone:{
type:DataTypes.STRING,
allowNull:false
},


email:{
type:DataTypes.STRING
},


address:{
type:DataTypes.STRING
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
tableName:"suppliers",
timestamps:true
}

);


module.exports=Supplier;