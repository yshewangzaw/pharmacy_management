const userService =
require("../services/userService");


const ApiResponse =
require("../utils/ApiResponse");



class UserController {



async getAllUsers(req,res,next){

try{


const page =
Number(req.query.page) || 1;


const limit =
Number(req.query.limit) || 10;


const search =
req.query.search || null;



const users =
await userService.getAllUsers(
    page,
    limit,
    search
);



return ApiResponse.success(
    res,
    200,
    "Users retrieved successfully",
    users
);



}catch(error){

next(error);

}

}




async getUserById(req,res,next){

    try{


        const user =
        await userService.getUserById(
            req.params.id
        );


        return ApiResponse.success(
            res,
            200,
            "User retrieved successfully",
            user
        );


    }catch(error){

        next(error);

    }

}





async createUser(req,res,next){

    try{


        const user =
        await userService.createUser(
            req.body
        );


        return ApiResponse.success(
            res,
            201,
            "User created successfully",
            user
        );


    }catch(error){

        next(error);

    }

}





async updateUser(req,res,next){

    try{


        const user =
        await userService.updateUser(
            req.params.id,
            req.body
        );


        return ApiResponse.success(
            res,
            200,
            "User updated successfully",
            user
        );


    }catch(error){

        next(error);

    }

}





async deleteUser(req,res,next){

    try{


        await userService.deleteUser(
            req.params.id
        );


        return ApiResponse.success(
            res,
            200,
            "User deleted successfully"
        );


    }catch(error){

        next(error);

    }

}

async getProfile(req,res,next){

    try{


        const user =
        await userService.getProfile(
            req.user.id
        );


        return ApiResponse.success(
            res,
            200,
            "Profile retrieved successfully",
            user
        );


    }catch(error){

        next(error);

    }

}
async changePassword(req,res,next){

    try{

        console.log("CHANGE PASSWORD ROUTE HIT");

        const {
            oldPassword,
            newPassword
        } = req.body;

        await userService.changePassword(
            req.user.id,
            oldPassword,
            newPassword
        );

        return ApiResponse.success(
            res,
            200,
            "Password changed successfully"
        );

    }catch(error){

        next(error);
    }
}
}



module.exports =
new UserController();