const categoryService =
require("../services/categoryService");


const ApiResponse =
require("../utils/ApiResponse");



class CategoryController {



async createCategory(req,res,next){

    try{


        const category =
        await categoryService.createCategory(
            req.body
        );


        return ApiResponse.success(
            res,
            201,
            "Category created successfully",
            category
        );


    }catch(error){

        next(error);

    }

}




async getAllCategories(req,res,next){

    try{


        const categories =
        await categoryService.getAllCategories();



        return ApiResponse.success(
            res,
            200,
            "Categories retrieved successfully",
            categories
        );


    }catch(error){

        next(error);

    }

}





async getCategoryById(req,res,next){

    try{


        const category =
        await categoryService.getCategoryById(
            req.params.id
        );


        return ApiResponse.success(
            res,
            200,
            "Category retrieved successfully",
            category
        );


    }catch(error){

        next(error);

    }

}





async updateCategory(req,res,next){

    try{


        const category =
        await categoryService.updateCategory(
            req.params.id,
            req.body
        );


        return ApiResponse.success(
            res,
            200,
            "Category updated successfully",
            category
        );


    }catch(error){

        next(error);

    }

}





async deleteCategory(req,res,next){

    try{


        await categoryService.deleteCategory(
            req.params.id
        );


        return ApiResponse.success(
            res,
            200,
            "Category deleted successfully"
        );


    }catch(error){

        next(error);

    }

}


}



module.exports =
new CategoryController();