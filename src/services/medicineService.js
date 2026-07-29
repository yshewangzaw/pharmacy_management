const medicineRepository =
require("../repositories/medicineRepository");


const categoryRepository =
require("../repositories/categoryRepository");


const ApiError =
require("../utils/ApiError");



class MedicineService {



async createMedicine(data){

    // Check if category exists
    const category =
    await categoryRepository.findById(
        data.categoryId
    );

    if(!category){

        throw new ApiError(
            404,
            "Category not found"
        );

    }

    // Check if batch number already exists
    const existingMedicine =
    await medicineRepository.findByBatchNumber(
        data.batchNumber
    );

    if(existingMedicine){

        throw new ApiError(
            409,
            "Batch number already exists"
        );

    }

    // Create medicine
    return await medicineRepository.createMedicine(
        data
    );

}




async getAllMedicines(
    page,
    limit,
    search,
    categoryId
){


    return await medicineRepository.findAll(

        page,
        limit,
        search,
        categoryId

    );


}


async getMedicineById(id){


    const medicine =
    await medicineRepository.findById(id);



    if(!medicine){

        throw new ApiError(
            404,
            "Medicine not found"
        );

    }


    return medicine;


}




async updateMedicine(id,data){


    const medicine =
    await medicineRepository.updateMedicine(
        id,
        data
    );


    if(!medicine){

        throw new ApiError(
            404,
            "Medicine not found"
        );

    }


    return medicine;


}




async deleteMedicine(id){


    const medicine =
    await medicineRepository.deleteMedicine(
        id
    );


    if(!medicine){

        throw new ApiError(
            404,
            "Medicine not found"
        );

    }


    return medicine;


}



}


module.exports =
new MedicineService();