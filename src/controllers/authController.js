const authService = require("../services/authService");
const ApiResponse = require("../utils/ApiResponse");


class AuthController {


    async register(req,res,next){

        try{

            const user =
            await authService.register(req.body);


            return ApiResponse.success(
                res,
                201,
                "User registered successfully",
                user
            );


        }catch(error){

            next(error);

        }

    }





    async login(req,res,next){

        try{


            const {email,password} = req.body;


            const result =
            await authService.login(
                email,
                password
            );


            return ApiResponse.success(
                res,
                200,
                "Login successful",
                result
            );


        }catch(error){

            next(error);

        }

    }


}


module.exports = new AuthController();