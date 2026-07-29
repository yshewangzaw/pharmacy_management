const express = require("express");

const router = express.Router();

const supplierController =
require("../controllers/supplierController");

const { verifyToken } =
require("../middleware/authMiddleware");

const authorize =
require("../middleware/roleMiddleware");

const validate =
require("../middleware/validationMiddleware");

const {

    createSupplierValidator,

    updateSupplierValidator

} = require("../validators/supplierValidator");



// GET ALL
router.get(

    "/",

    verifyToken,

    authorize("admin","pharmacist"),

    supplierController.getAllSuppliers

);



// GET BY ID
router.get(

    "/:id",

    verifyToken,

    authorize("admin","pharmacist"),

    supplierController.getSupplierById

);



// CREATE
router.post(

    "/",

    verifyToken,

    authorize("admin"),

    createSupplierValidator,

    validate,

    supplierController.createSupplier

);



// UPDATE
router.put(

    "/:id",

    verifyToken,

    authorize("admin"),

    updateSupplierValidator,

    validate,

    supplierController.updateSupplier

);



// DELETE
router.delete(

    "/:id",

    verifyToken,

    authorize("admin"),

    supplierController.deleteSupplier

);

module.exports = router;