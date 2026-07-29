const saleService =
require("../services/saleService");


const ApiResponse =
require("../utils/ApiResponse");



class SaleController {



async createSale(req,res,next){

try{


const sale =
await saleService.createSale({

...req.body,

createdBy:req.user.id

});



return ApiResponse.success(
res,
201,
"Sale created successfully",
sale
);



}catch(error){

next(error);

}


}




async getAllSales(req,res,next){

try{


const sales =
await saleService.getAllSales();



return ApiResponse.success(
res,
200,
"Sales retrieved successfully",
sales
);



}catch(error){

next(error);

}


}





async getSaleById(req,res,next){

try{


const sale =
await saleService.getSaleById(
req.params.id
);



return ApiResponse.success(
res,
200,
"Sale retrieved successfully",
sale
);



}catch(error){

next(error);

}


}



}



module.exports =
new SaleController();