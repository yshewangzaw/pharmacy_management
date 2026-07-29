const router =
require("express").Router();


const controller =
require("../controllers/stockAdjustmentController");


const {
verifyToken
}=require("../middleware/authMiddleware");



router.post(
"/",
verifyToken,
controller.createAdjustment
);



router.get(
"/",
verifyToken,
controller.getAll
);



module.exports = router;