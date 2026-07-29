const {
Purchase,
PurchaseItem,
Medicine,
Supplier
}=require("../models");


class PurchaseRepository{


async createPurchase(data,transaction){

return await Purchase.create(
data,
{
transaction
}
);

}



async createPurchaseItem(data,transaction){

return await PurchaseItem.create(
data,
{
transaction
}
);

}



async findAll(){

return await Purchase.findAll({

include:[

{
model:Supplier
},


{
model:PurchaseItem,

include:[
{
model:Medicine
}
]

}

]

});

}



async findById(id){

return await Purchase.findByPk(
id,
{

include:[

{
model:Supplier
},


{
model:PurchaseItem,

include:[
{
model:Medicine
}
]

}

]

}

);

}


}


module.exports=
new PurchaseRepository();