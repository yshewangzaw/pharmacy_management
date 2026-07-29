const {
    Medicine,
    Sale,
    Purchase
} = require("../models");


class DashboardService {


async getDashboard(){

    const totalMedicines =
    await Medicine.count();


    const totalSales =
    await Sale.count();


    const totalPurchases =
    await Purchase.count();



    const lowStockMedicines =
    await Medicine.count({

        where:{
            quantity:{
                [require("sequelize").Op.lt]:10
            }
        }

    });



    return {

        totalMedicines,

        totalSales,

        totalPurchases,

        lowStockMedicines

    };


}



}


module.exports =
new DashboardService();