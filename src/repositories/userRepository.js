const { User } = require("../models");
const { Op } = require("sequelize");


class UserRepository {


async findAll(page, limit, search){


    const offset = (page - 1) * limit;


    return await User.findAndCountAll({

        attributes:{
            exclude:["password"]
        },


        where: search ? {

            [Op.or]:[

                {
                    name:{
                        [Op.like]:`%${search}%`
                    }
                },

                {
                    email:{
                        [Op.like]:`%${search}%`
                    }
                }

            ]

        } : {},


        limit,

        offset

    });


}



    async findByEmail(email){

        return await User.findOne({

            where:{
                email
            }

        });

    }




    async findById(id){

        return await User.findByPk(
            id,
            {
                attributes:{
                    exclude:["password"]
                }
            }
        );

    }




    async createUser(data){

        return await User.create(data);

    }




    async updateUser(id,data){


        await User.update(
            data,
            {
                where:{
                    id
                }
            }
        );


        return await this.findById(id);


    }





    async deleteUser(id){


        return await User.destroy({

            where:{
                id
            }

        });


    }
async getProfile(id){

    return await User.findByPk(
        id,
        {
            attributes:{
                exclude:["password"]
            }
        }
    );

}
async findByIdWithPassword(id){

    return await User.findByPk(id);

}

}



module.exports =
new UserRepository();