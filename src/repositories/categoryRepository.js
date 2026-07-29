const { Category } = require("../models");


class CategoryRepository {


    async createCategory(data){

        return await Category.create(data);

    }



    async findAll(){

        return await Category.findAll({

            order:[
                ["createdAt","DESC"]
            ]

        });

    }



    async findById(id){

        return await Category.findByPk(id);

    }



    async updateCategory(id,data){

        const category =
        await Category.findByPk(id);


        if(!category){

            return null;

        }


        return await category.update(data);

    }



    async deleteCategory(id){

        const category =
        await Category.findByPk(id);


        if(!category){

            return null;

        }


        await category.update({

            status:"inactive"

        });


        return category;

    }



}


module.exports =
new CategoryRepository();