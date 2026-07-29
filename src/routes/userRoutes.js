const express = require("express");

const router = express.Router();


const userController =
require("../controllers/userController");


const { verifyToken } =
require("../middleware/authMiddleware");


const authorize =
require("../middleware/roleMiddleware");


const validate =
require("../middleware/validationMiddleware");


const {
    createUserValidator
} =
require("../validators/userValidator");



/*
GET CURRENT USER PROFILE

Any authenticated user
*/
// Profile
router.get(
    "/profile",
    verifyToken,
    userController.getProfile
);


// Change password
router.put(
    "/change-password",
    verifyToken,
    userController.changePassword
);


// Get user by id
router.get(
    "/:id",
    verifyToken,
    authorize("admin"),
    userController.getUserById
);


// Update user
router.put(
    "/:id",
    verifyToken,
    authorize("admin"),
    userController.updateUser
);



module.exports = router;