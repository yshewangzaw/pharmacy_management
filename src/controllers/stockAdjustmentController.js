const stockAdjustmentService =
require("../services/stockAdjustmentService");


const ApiResponse =
require("../utils/ApiResponse");


class StockAdjustmentController{


async createAdjustment(req,res,next){

try{


const adjustment =
await stockAdjustmentService.createAdjustment({

    ...req.body,

    createdBy:req.user.id

});


return ApiResponse.success(
    res,
    201,
    "Stock adjustment created successfully",
    adjustment
);


}catch(error){

next(error);

}

}



async getAll(req,res,next){

try{


const adjustments =
await stockAdjustmentService.getAll();


return ApiResponse.success(
    res,
    200,
    "Stock adjustments retrieved successfully",
    adjustments
);


}catch(error){

next(error);

}

}


}


module.exports =
new StockAdjustmentController();