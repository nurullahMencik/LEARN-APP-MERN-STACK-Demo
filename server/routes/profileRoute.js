const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const { updatePassword, deleteAccount } = require("../controllers/profileController");

router.put("/updatePassword", verifyToken, updatePassword);
router.delete("/deleteAccount", verifyToken, deleteAccount);

module.exports = router;
