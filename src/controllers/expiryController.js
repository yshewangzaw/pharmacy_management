const expiryService =
require("../services/expiryService");


const ApiResponse =
require("../utils/ApiResponse");



class ExpiryController{


async expired(req,res,next){

try{


const medicines =
await expiryService.getExpiredMedicines();


return ApiResponse.success(
res,
200,
"Expired medicines retrieved",
medicines
);


}catch(error){

next(error);

}

}




async expiringSoon(req,res,next){

try{


const medicines =
await expiryService.getExpiringSoon();


return ApiResponse.success(
res,
200,
"Expiring medicines retrieved",
medicines
);


}catch(error){

next(error);

}

}


}


module.exports =
new ExpiryController();