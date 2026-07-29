const {Supplier}=require("../models");


class SupplierRepository{


async createSupplier(data){

return await Supplier.create(data);

}



async findAll(){

return await Supplier.findAll({
where:{
status:"active"
}
});

}



async findById(id){

return await Supplier.findByPk(id);

}



async updateSupplier(id,data){

const supplier=
await Supplier.findByPk(id);


if(!supplier){

return null;

}


return await supplier.update(data);

}



async deleteSupplier(id){

const supplier=
await Supplier.findByPk(id);


if(!supplier){

return null;

}


return await supplier.update({
status:"inactive"
});


}


}


module.exports=
new SupplierRepository();