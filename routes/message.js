const express = require("express");
const router = express.Router();
const { submitMessage } = require("../controllers/messageController");
const authenticateUser = require("../middleware/auth");

router.post("/submit", authenticateUser, submitMessage);

module.exports = router;
