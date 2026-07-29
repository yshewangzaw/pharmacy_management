const {
    Purchase,
    PurchaseItem,
    Sale,
    SaleItem,
    Medicine,
    Supplier,
    User,
    Category,
    StockAdjustment,
}=require("./");


Medicine.hasMany(
StockAdjustment,
{
foreignKey:"medicineId"
}
);



StockAdjustment.belongsTo(
Medicine,
{
foreignKey:"medicineId"
}
);



StockAdjustment.belongsTo(
User,
{
foreignKey:"createdBy"
}
);
// =====================
// Purchase Relationships
// =====================


Purchase.belongsTo(
    Supplier,
    {
        foreignKey:"supplierId"
    }
);


Supplier.hasMany(
    Purchase,
    {
        foreignKey:"supplierId"
    }
);



Purchase.hasMany(
    PurchaseItem,
    {
        foreignKey:"purchaseId"
    }
);



PurchaseItem.belongsTo(
    Purchase,
    {
        foreignKey:"purchaseId"
    }
);



PurchaseItem.belongsTo(
    Medicine,
    {
        foreignKey:"medicineId"
    }
);



Medicine.hasMany(
    PurchaseItem,
    {
        foreignKey:"medicineId"
    }
);



Purchase.belongsTo(
    User,
    {
        foreignKey:"createdBy"
    }
);
// =====================
// Medicine - Category Relationships
// =====================


Medicine.belongsTo(
    Category,
    {
        foreignKey:"categoryId"
    }
);



Category.hasMany(
    Medicine,
    {
        foreignKey:"categoryId"
    }
);

// =====================
// Category - Medicine Relationship
// =====================

Category.hasMany(
    Medicine,
    {
        foreignKey:"categoryId"
    }
);


Medicine.belongsTo(
    Category,
    {
        foreignKey:"categoryId"
    }
);



Sale.hasMany(
    SaleItem,
    {
        foreignKey:"saleId"
    }
);



SaleItem.belongsTo(
    Sale,
    {
        foreignKey:"saleId"
    }
);



SaleItem.belongsTo(
    Medicine,
    {
        foreignKey:"medicineId"
    }
);



Medicine.hasMany(
    SaleItem,
    {
        foreignKey:"medicineId"
    }
);



Sale.belongsTo(
    User,
    {
        foreignKey:"createdBy"
    }
);




module.exports={};