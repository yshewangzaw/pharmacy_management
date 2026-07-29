const router=require("express").Router();

const purchaseController=
require("../controllers/purchaseController");


const {verifyToken}=require("../middleware/authMiddleware");



router.post(
"/",
verifyToken,
purchaseController.createPurchase
);



router.get(
"/",
verifyToken,
purchaseController.getAllPurchases
);



router.get(
"/:id",
verifyToken,
purchaseController.getPurchaseById
);



module.exports=router;