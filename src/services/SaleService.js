const sequelize =
require("../config/database");

const saleRepository =
require("../repositories/saleRepository");

const medicineRepository =
require("../repositories/medicineRepository");

const ApiError =
require("../utils/ApiError");


class SaleService {


async createSale(data){


const transaction =
await sequelize.transaction();


try{


let totalAmount = 0;



// Check stock first

for(const item of data.items){


const medicine =
await medicineRepository.findById(
item.medicineId
);



if(!medicine){

throw new ApiError(
404,
"Medicine not found"
);

}



if(medicine.quantity < item.quantity){


throw new ApiError(
400,
`Insufficient stock for ${medicine.name}`
);


}



totalAmount +=
item.quantity * item.unitPrice;


}




// Create sale

const sale =
await saleRepository.createSale({

invoiceNumber:
"INV-" + Date.now(),

customerId:data.customerId,

saleDate:new Date(),

totalAmount,

createdBy:data.createdBy


},transaction);





// Create sale items

for(const item of data.items){



await saleRepository.createSaleItem({

saleId:sale.id,

medicineId:item.medicineId,

quantity:item.quantity,

unitPrice:item.unitPrice,

subtotal:
item.quantity * item.unitPrice


},transaction);





await medicineRepository.decreaseStock(

item.medicineId,

item.quantity,

transaction

);


}



await transaction.commit();


return sale;



}catch(error){


await transaction.rollback();

throw error;


}



}



async getAllSales(){

return await saleRepository.findAll();

}



async getSaleById(id){


const sale =
await saleRepository.findById(id);


if(!sale){

throw new ApiError(
404,
"Sale not found"
);

}


return sale;


}



}


module.exports =
new SaleService();