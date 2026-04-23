const express = require("express");
const router = express.Router();
const mainController = require("../controllers/mainController");

router.get("/", mainController.getInformation);
router.get("/profile", mainController.getProfile);

module.exports = router;
