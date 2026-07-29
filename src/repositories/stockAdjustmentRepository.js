const {
    StockAdjustment
}=require("../models");



class StockAdjustmentRepository{


async create(data, transaction){


    return await StockAdjustment.create(
        data,
        {
            transaction
        }
    );


}



async findAll(){


    return await StockAdjustment.findAll({

        order:[
            ["createdAt","DESC"]
        ]

    });


}



async findById(id){


    return await StockAdjustment.findByPk(id);


}
async getAllAdjustments(){

    return await repository.findAll();

}



}



module.exports =
new StockAdjustmentRepository();