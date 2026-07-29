const express = require("express");

const router = express.Router();


const categoryController =
require("../controllers/categoryController");


const { verifyToken } =
require("../middleware/authMiddleware");


const authorize =
require("../middleware/roleMiddleware");



// Create category
router.post(
"/",
verifyToken,
authorize("admin"),
categoryController.createCategory
);



// Get all
router.get(
"/",
verifyToken,
categoryController.getAllCategories
);



// Get one
router.get(
"/:id",
verifyToken,
categoryController.getCategoryById
);



// Update
router.put(
"/:id",
verifyToken,
authorize("admin"),
categoryController.updateCategory
);



// Delete
router.delete(
"/:id",
verifyToken,
authorize("admin"),
categoryController.deleteCategory
);


module.exports = router;