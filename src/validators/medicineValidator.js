const { body } = require("express-validator");


const createMedicineValidator = [

    body("name")
    .notEmpty()
    .withMessage("Medicine name is required"),


    body("genericName")
    .notEmpty()
    .withMessage("Generic name is required"),


    body("categoryId")
    .notEmpty()
    .withMessage("Category is required")
    .isInt()
    .withMessage("Category ID must be a number"),



    body("batchNumber")
    .notEmpty()
    .withMessage("Batch number is required"),



    body("quantity")
    .isInt({min:0})
    .withMessage("Quantity cannot be negative"),



    body("purchasePrice")
    .isFloat({min:0})
    .withMessage("Purchase price must be positive"),



    body("sellingPrice")
    .isFloat({min:0})
    .withMessage("Selling price must be positive"),



    body("expiryDate")
    .notEmpty()
    .withMessage("Expiry date is required")

];



const updateMedicineValidator = [

    body("quantity")
    .optional()
    .isInt({min:0})
    .withMessage("Quantity cannot be negative"),



    body("purchasePrice")
    .optional()
    .isFloat({min:0})
    .withMessage("Purchase price must be positive"),



    body("sellingPrice")
    .optional()
    .isFloat({min:0})
    .withMessage("Selling price must be positive")

];



module.exports = {

    createMedicineValidator,

    updateMedicineValidator

};