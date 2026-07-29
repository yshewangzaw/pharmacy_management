const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sanitizeUser =
require("../utils/sanitizeUser");
const userRepository = require("../repositories/userRepository");

const ApiError = require("../utils/ApiError");


class AuthService {



async register(userData){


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




async login(email,password){

    const user =
    await userRepository.findByEmail(email);


    if(!user){

        throw new ApiError(
            401,
            "Invalid credentials"
        );

    }


    const isMatch =
    await bcrypt.compare(
        password,
        user.password
    );


    if(!isMatch){

        throw new ApiError(
            401,
            "Invalid credentials"
        );

    }



    const token =
    jwt.sign(
        {
            id:user.id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1d"
        }
    );



    return {

        user:sanitizeUser(user),

        token

    };



}


}


module.exports = new AuthService();