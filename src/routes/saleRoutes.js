const router =
require("express").Router();


const saleController =
require("../controllers/saleController");


const {
verifyToken
}=require("../middleware/authMiddleware");



router.post(
"/",
verifyToken,
saleController.createSale
);



router.get(
"/",
verifyToken,
saleController.getAllSales
);



router.get(
"/:id",
verifyToken,
saleController.getSaleById
);



module.exports = router;