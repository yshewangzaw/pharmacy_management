const categoryRepository =
require("../repositories/categoryRepository");


const ApiError =
require("../utils/ApiError");



class CategoryService {



async createCategory(data){


    const existing =
    await categoryRepository.findAll();


    const found =
    existing.find(
        category =>
        category.name.toLowerCase()
        === data.name.toLowerCase()
    );


    if(found){

        throw new ApiError(
            409,
            "Category already exists"
        );

    }



    return await categoryRepository.createCategory(
        data
    );

}




async getAllCategories(){


    return await categoryRepository.findAll();


}




async getCategoryById(id){


    const category =
    await categoryRepository.findById(id);



    if(!category){

        throw new ApiError(
            404,
            "Category not found"
        );

    }


    return category;


}




async updateCategory(id,data){


    const category =
    await categoryRepository.updateCategory(
        id,
        data
    );


    if(!category){

        throw new ApiError(
            404,
            "Category not found"
        );

    }


    return category;


}




async deleteCategory(id){


    const category =
    await categoryRepository.deleteCategory(id);



    if(!category){

        throw new ApiError(
            404,
            "Category not found"
        );

    }


    return category;


}



}


module.exports =
new CategoryService();