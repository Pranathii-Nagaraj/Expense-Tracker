const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense,
    getExpenseSummary,
    getMonthlySummary
} = require("../controllers/expenseController");

router.post("/", auth, addExpense);

router.get("/", auth, getExpenses);

router.get("/summary", auth, getExpenseSummary);

router.put("/:id", auth, updateExpense);

router.delete("/:id", auth, deleteExpense);

router.get("/summary/monthly", auth, getMonthlySummary);

module.exports = router;