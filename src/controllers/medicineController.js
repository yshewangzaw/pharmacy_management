const medicineService =
require("../services/medicineService");


const ApiResponse =
require("../utils/ApiResponse");



class MedicineController {



async createMedicine(req,res,next){

try{


const medicine =
await medicineService.createMedicine(
    req.body
);



return ApiResponse.success(
    res,
    201,
    "Medicine created successfully",
    medicine
);


}catch(error){

next(error);

}

}





async getAllMedicines(req,res,next){

try{


const page =
Number(req.query.page) || 1;


const limit =
Number(req.query.limit) || 10;


const search =
req.query.search || null;


const categoryId =
req.query.categoryId || null;



const medicines =
await medicineService.getAllMedicines(

    page,
    limit,
    search,
    categoryId

);



return ApiResponse.success(

    res,
    200,
    "Medicines retrieved successfully",
    medicines

);



}catch(error){

next(error);

}

}



async getMedicineById(req,res,next){

try{


const medicine =
await medicineService.getMedicineById(
    req.params.id
);



return ApiResponse.success(
    res,
    200,
    "Medicine retrieved successfully",
    medicine
);



}catch(error){

next(error);

}

}





async updateMedicine(req,res,next){

try{


const medicine =
await medicineService.updateMedicine(
    req.params.id,
    req.body
);



return ApiResponse.success(
    res,
    200,
    "Medicine updated successfully",
    medicine
);



}catch(error){

next(error);

}

}





async deleteMedicine(req,res,next){

try{


await medicineService.deleteMedicine(
    req.params.id
);



return ApiResponse.success(
    res,
    200,
    "Medicine deleted successfully"
);



}catch(error){

next(error);

}

}


}



module.exports =
new MedicineController();