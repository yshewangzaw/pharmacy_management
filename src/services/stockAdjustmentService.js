const sequelize =
require("../config/database");


const medicineRepository =
require("../repositories/medicineRepository");


const stockAdjustmentRepository =
require("../repositories/stockAdjustmentRepository");


const ApiError =
require("../utils/ApiError");



class StockAdjustmentService{


async createAdjustment(data){


const transaction =
await sequelize.transaction();


try{


const medicine =
await medicineRepository.findById(
data.medicineId
);



if(!medicine){

throw new ApiError(
404,
"Medicine not found"
);

}



const oldQuantity =
medicine.quantity;



const difference =
data.newQuantity - oldQuantity;



const adjustment =
await stockAdjustmentRepository.create({

medicineId:data.medicineId,

oldQuantity,

newQuantity:data.newQuantity,

difference,

reason:data.reason,

createdBy:data.createdBy

},transaction);




await medicine.update({

quantity:data.newQuantity

},{transaction});




await transaction.commit();



return adjustment;



}catch(error){


await transaction.rollback();

throw error;


}


}


}


module.exports =
new StockAdjustmentService();