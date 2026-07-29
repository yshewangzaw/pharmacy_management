const router =
require("express").Router();


const expiryController =
require("../controllers/expiryController");


const {
verifyToken
}=require("../middleware/authMiddleware");



router.get(
"/expired",
verifyToken,
expiryController.expired
);



router.get(
"/expiring-soon",
verifyToken,
expiryController.expiringSoon
);



module.exports = router;