const {
    Medicine,
    Category
}=require("./");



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