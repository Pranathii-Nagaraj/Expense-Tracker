const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    setBudget,
    getCurrentBudget
} = require("../controllers/budgetController");

// Create or Update Budget
router.post("/", auth, setBudget);

// Get Current Budget
router.get("/current", auth, getCurrentBudget);

module.exports = router;