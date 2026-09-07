const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const purchaseController = require("../controllers/purchaseController.js");

router.post("/", verifyToken, purchaseController.purchaseCourses);

module.exports = router;
