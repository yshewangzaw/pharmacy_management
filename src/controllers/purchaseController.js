const purchaseService=
require("../services/purchaseService");


const ApiResponse=
require("../utils/ApiResponse");



class PurchaseController{


async createPurchase(req,res,next){

try{


const purchase =
await purchaseService.createPurchase({

...req.body,

createdBy:req.user.id

});


return ApiResponse.success(
res,
201,
"Purchase created successfully",
purchase
);


}catch(error){

next(error);

}

}




async getAllPurchases(req,res,next){

try{


const purchases=
await purchaseService.getAllPurchases();


return ApiResponse.success(
res,
200,
"Purchases retrieved successfully",
purchases
);


}catch(error){

next(error);

}


}




async getPurchaseById(req,res,next){

try{


const purchase =
await purchaseService.getPurchaseById(
req.params.id
);


return ApiResponse.success(
res,
200,
"Purchase retrieved successfully",
purchase
);


}catch(error){

next(error);

}


}


}


module.exports=
new PurchaseController();