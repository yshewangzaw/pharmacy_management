const express=require("express");

const router=express.Router();

const {
createMedicineValidator,
updateMedicineValidator
}
=
require("../validators/medicineValidator");


const validate =
require("../middleware/validationMiddleware");
const medicineController =
require("../controllers/medicineController");


const {verifyToken}=require("../middleware/authMiddleware");


const authorize =
require("../middleware/roleMiddleware");



// create medicine

router.post(
"/",
verifyToken,
authorize("admin","pharmacist"),
createMedicineValidator,
validate,
medicineController.createMedicine
);



// get all

router.get(
"/",
verifyToken,
medicineController.getAllMedicines
);



// get one

router.get(
"/:id",
verifyToken,
medicineController.getMedicineById
);



// update

router.put(
"/:id",
verifyToken,
authorize("admin","pharmacist"),
updateMedicineValidator,
validate,
medicineController.updateMedicine
);


// delete

router.delete(
"/:id",
verifyToken,
authorize("admin"),
medicineController.deleteMedicine
);



module.exports=router;