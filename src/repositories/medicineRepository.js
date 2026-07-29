const { Medicine, Category } = require("../models");


class MedicineRepository {


    async createMedicine(data){

        return await Medicine.create(data);

    }



    async findAll(
    page,
    limit,
    search,
    categoryId
){


    const offset =
    (page - 1) * limit;



    const where = {

    status:"active"

};



    if(search){

        where.name = {

            [require("sequelize").Op.like]:
            `%${search}%`

        };

    }



    if(categoryId){

        where.categoryId = categoryId;

    }




    return await Medicine.findAndCountAll({

        where,


        include:[

            {

                model:Category,

                attributes:[
                    "id",
                    "name"
                ]

            }

        ],


        limit,

        offset,


        order:[

            ["createdAt","DESC"]

        ]

    });


}

    async findById(id){

        return await Medicine.findByPk(id,{

            include:[
                {
                    model:Category,
                    attributes:[
                        "id",
                        "name"
                    ]
                }
            ]

        });

    }

async findByBatchNumber(batchNumber){

    return await Medicine.findOne({

        where:{
            batchNumber
        }

    });

}

    async updateMedicine(id,data){


        const medicine =
        await Medicine.findByPk(id);



        if(!medicine){

            return null;

        }



        return await medicine.update(data);

    }



    async deleteMedicine(id){


        const medicine =
        await Medicine.findByPk(id);



        if(!medicine){

            return null;

        }



        return await medicine.update({

            status:"inactive"

        });


    }
    async increaseStock(id, quantity, transaction){

    const medicine =
    await Medicine.findByPk(id);


    if(!medicine){

        return null;

    }


    medicine.quantity =
    medicine.quantity + quantity;


    return await medicine.save(
        {transaction}
    );

}
async decreaseStock(
id,
quantity,
transaction
){


const medicine =
await Medicine.findByPk(
id,
{
transaction
}
);



if(!medicine){

return null;

}



if(
medicine.quantity < quantity
){

throw new ApiError(
400,
"Insufficient stock"
);

}



medicine.quantity -= quantity;



return await medicine.save({
transaction
});


}

}


module.exports =
new MedicineRepository();