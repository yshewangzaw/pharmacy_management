const { body } = require("express-validator");

const createSupplierValidator = [

    body("name")
    .notEmpty()
    .withMessage("Supplier name is required"),

    body("contactPerson")
    .notEmpty()
    .withMessage("Contact person is required"),

    body("phone")
    .notEmpty()
    .withMessage("Phone number is required"),

    body("email")
    .optional()
    .isEmail()
    .withMessage("Valid email is required"),

    body("address")
    .notEmpty()
    .withMessage("Address is required")

];


const updateSupplierValidator = [

    body("name")
    .optional()
    .notEmpty()
    .withMessage("Supplier name cannot be empty"),

    body("contactPerson")
    .optional()
    .notEmpty()
    .withMessage("Contact person cannot be empty"),

    body("phone")
    .optional()
    .notEmpty()
    .withMessage("Phone number cannot be empty"),

    body("email")
    .optional()
    .isEmail()
    .withMessage("Valid email is required"),

    body("address")
    .optional()
    .notEmpty()
    .withMessage("Address cannot be empty")

];

module.exports = {

    createSupplierValidator,

    updateSupplierValidator

};