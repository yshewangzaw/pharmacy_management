const router =
require("express").Router();


const dashboardController =
require("../controllers/dashboardController");


const {
verifyToken
}=require("../middleware/authMiddleware");



router.get(
"/",
verifyToken,
dashboardController.getDashboard
);



module.exports = router;