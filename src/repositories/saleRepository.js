const {
    Sale,
    SaleItem,
    Medicine,
    User
}=require("../models");


class SaleRepository {


async createSale(data,transaction){

    return await Sale.create(
        data,
        {
            transaction
        }
    );

}



async createSaleItem(data,transaction){

    return await SaleItem.create(
        data,
        {
            transaction
        }
    );

}



async findAll(){

    return await Sale.findAll({

        include:[

            {
                model:SaleItem,

                include:[
                    {
                        model:Medicine,
                        attributes:[
                            "id",
                            "name"
                        ]
                    }
                ]

            },

            {
                model:User,
                attributes:[
                    "id",
                    "name"
                ]
            }

        ],

        order:[
            ["createdAt","DESC"]
        ]

    });

}



async findById(id){


    return await Sale.findByPk(
        id,
        {

        include:[

            {
                model:SaleItem,

                include:[
                    {
                        model:Medicine,
                        attributes:[
                            "id",
                            "name"
                        ]
                    }
                ]

            },

            {
                model:User,
                attributes:[
                    "id",
                    "name"
                ]
            }

        ]

        }
    );

}



}


module.exports =
new SaleRepository();