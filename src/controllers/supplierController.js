const supplierService =
require("../services/supplierService");

const ApiResponse =
require("../utils/ApiResponse");

class SupplierController {

    async createSupplier(req,res,next){

        try{

            const supplier =
            await supplierService.createSupplier(
                req.body
            );

            return ApiResponse.success(

                res,

                201,

                "Supplier created successfully",

                supplier

            );

        }catch(error){

            next(error);

        }

    }

    async getAllSuppliers(req,res,next){

        try{

            const page =
            Number(req.query.page) || 1;

            const limit =
            Number(req.query.limit) || 10;

            const search =
            req.query.search || null;

            const suppliers =
            await supplierService.getAllSuppliers(

                page,
                limit,
                search

            );

            return ApiResponse.success(

                res,

                200,

                "Suppliers retrieved successfully",

                suppliers

            );

        }catch(error){

            next(error);

        }

    }

    async getSupplierById(req,res,next){

        try{

            const supplier =
            await supplierService.getSupplierById(
                req.params.id
            );

            return ApiResponse.success(

                res,

                200,

                "Supplier retrieved successfully",

                supplier

            );

        }catch(error){

            next(error);

        }

    }

    async updateSupplier(req,res,next){

        try{

            const supplier =
            await supplierService.updateSupplier(

                req.params.id,

                req.body

            );

            return ApiResponse.success(

                res,

                200,

                "Supplier updated successfully",

                supplier

            );

        }catch(error){

            next(error);

        }

    }

    async deleteSupplier(req,res,next){

        try{

            await supplierService.deleteSupplier(
                req.params.id
            );

            return ApiResponse.success(

                res,

                200,

                "Supplier deleted successfully"

            );

        }catch(error){

            next(error);

        }

    }

}

module.exports = new SupplierController();