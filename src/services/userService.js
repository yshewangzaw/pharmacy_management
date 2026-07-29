const bcrypt = require("bcrypt");
const sanitizeUser =
require("../utils/sanitizeUser");
const userRepository =
require("../repositories/userRepository");


const ApiError =
require("../utils/ApiError");



class UserService {



    async getAllUsers(page,limit,search){


    return await userRepository.findAll(
        page,
        limit,
        search
    );


}



    async getUserById(id){


        const user =
        await userRepository.findById(id);



        if(!user){

            throw new ApiError(
                404,
                "User not found"
            );

        }


        return user;


    }





    async createUser(userData){



        const existingUser =
        await userRepository.findByEmail(
            userData.email
        );



        if(existingUser){

            throw new ApiError(
                409,
                "Email already exists"
            );

        }



        const hashedPassword =
        await bcrypt.hash(
            userData.password,
            10
        );



        const user =
        await userRepository.createUser({

            name:userData.name,

            email:userData.email,

            password:hashedPassword,

            role:userData.role

        });



        return sanitizeUser(user);


    }





    async updateUser(id,data){


        const user =
        await userRepository.findById(id);



        if(!user){

            throw new ApiError(
                404,
                "User not found"
            );

        }



        return await userRepository.updateUser(
            id,
            data
        );


    }





    async deleteUser(id){


        const user =
        await userRepository.findById(id);



        if(!user){

            throw new ApiError(
                404,
                "User not found"
            );

        }



        return await userRepository.deleteUser(id);


    }
    async getProfile(id){

    const user =
    await userRepository.getProfile(id);


    if(!user){

        throw new ApiError(
            404,
            "User not found"
        );

    }


    return user;

}
async changePassword(
    id,
    oldPassword,
    newPassword
){


    const user =
    await userRepository.findByIdWithPassword(id);



    if(!user){

        throw new ApiError(
            404,
            "User not found"
        );

    }



    const isMatch =
    await bcrypt.compare(
        oldPassword,
        user.password
    );



    if(!isMatch){

        throw new ApiError(
            400,
            "Old password is incorrect"
        );

    }



    const hashedPassword =
    await bcrypt.hash(
        newPassword,
        10
    );



    await userRepository.updateUser(
        id,
        {
            password: hashedPassword
        }
    );


    return true;

}


}


module.exports = new UserService();