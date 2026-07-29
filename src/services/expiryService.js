const { Medicine } = require("../models");
const { Op } = require("sequelize");


class ExpiryService {


async getExpiredMedicines(){


return await Medicine.findAll({

where:{

status:"active",

expiryDate:{
[Op.lt]:new Date()
}

}

});


}




async getExpiringSoon(){


const today = new Date();


const futureDate = new Date();


futureDate.setDate(
today.getDate()+30
);



return await Medicine.findAll({

where:{

status:"active",

expiryDate:{
[Op.between]:[
today,
futureDate
]
}

}

});


}



}


module.exports =
new ExpiryService();