const ApiError = require("../utils/ApiError");


const authorize = (...allowedRoles) => {


    return (req, res, next) => {


        try {


            if (!req.user) {

                throw new ApiError(
                    401,
                    "User not authenticated"
                );

            }



            if (!allowedRoles.includes(req.user.role)) {


                throw new ApiError(
                    403,
                    "You do not have permission to access this resource"
                );


            }



            next();



        } catch(error) {


            next(error);


        }


    };


};


module.exports = authorize;