const sequelize =
require("../config/database");


const purchaseRepository =
require("../repositories/purchaseRepository");


const medicineRepository =
require("../repositories/medicineRepository");


const supplierRepository =
require("../repositories/supplierRepository");


const ApiError =
require("../utils/ApiError");



class PurchaseService {



async createPurchase(data){


const transaction =
await sequelize.transaction();


try{


// 1. Check supplier

const supplier =
await supplierRepository.findById(
data.supplierId
);


if(!supplier){

throw new ApiError(
404,
"Supplier not found"
);

}

if(!data.items || data.items.length === 0){

    throw new ApiError(
        400,
        "Purchase must contain items"
    );

}


let totalAmount = 0;



// calculate total

data.items.forEach(item=>{


totalAmount += item.quantity * item.unitPrice;


});




// 2. Create purchase

const purchase =
await purchaseRepository.createPurchase({

    supplierId:data.supplierId,

    invoiceNumber:
    "PUR-" + Date.now(),

    purchaseDate:
    new Date(),

    createdBy:
    data.createdBy,

    totalAmount

},transaction);




// 3. Create items + update stock


for(const item of data.items){



await purchaseRepository.createPurchaseItem({

purchaseId:purchase.id,

medicineId:item.medicineId,

quantity:item.quantity,

unitPrice:item.unitPrice,

subtotal:
item.quantity * item.price


},transaction);





await medicineRepository.increaseStock(

item.medicineId,

item.quantity,

transaction

);



}




await transaction.commit();


return purchase;



}catch(error){


await transaction.rollback();


throw error;


}



}



async getAllPurchases(){

return await purchaseRepository.findAll();

}



async getPurchaseById(id){

const purchase =
await purchaseRepository.findById(id);


if(!purchase){

throw new ApiError(
404,
"Purchase not found"
);

}


return purchase;


}



}



module.exports =
new PurchaseService();