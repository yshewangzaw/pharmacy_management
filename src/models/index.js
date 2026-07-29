const sequelize=require("../config/database");

const User=require("./User");
const Category=require("./category");
const Medicine=require("./Medicine");

const Supplier=require("./Supplier");
const Purchase=require("./Purchase");
const PurchaseItem=require("./PurchaseItem");
const Sale=require("./Sale");
const SaleItem=require("./SaleItem");
const StockAdjustment =require("./StockAdjustment");
// Supplier 1 ---> Many Purchase

// Supplier.hasMany(Purchase,{
// foreignKey:"supplierId"
// });


// Purchase.belongsTo(Supplier,{
// foreignKey:"supplierId"
// });



// // Purchase 1 ---> Many Items

// Purchase.hasMany(PurchaseItem,{
// foreignKey:"purchaseId"
// });


// PurchaseItem.belongsTo(Purchase,{
// foreignKey:"purchaseId"
// });



// // Medicine 1 ---> Many Purchase Items

// Medicine.hasMany(PurchaseItem,{
// foreignKey:"medicineId"
// });


// PurchaseItem.belongsTo(Medicine,{
// foreignKey:"medicineId"
// });



module.exports={
sequelize,
User,
Category,
Medicine,
Supplier,
Purchase,
PurchaseItem,
Sale,
SaleItem,
StockAdjustment
};