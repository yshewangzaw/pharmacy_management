const supplierRepository=
require("../repositories/supplierRepository");


const ApiError=
require("../utils/ApiError");


class SupplierService{


async createSupplier(data){

return await supplierRepository.createSupplier(data);

}



async getAllSuppliers(){

return await supplierRepository.findAll();

}



async getSupplierById(id){

const supplier=
await supplierRepository.findById(id);


if(!supplier){

throw new ApiError(
404,
"Supplier not found"
);

}


return supplier;

}



async updateSupplier(id,data){

return await supplierRepository.updateSupplier(
id,
data
);

}



async deleteSupplier(id){

return await supplierRepository.deleteSupplier(id);

}


}


module.exports=
new SupplierService();