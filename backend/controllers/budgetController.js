const Budget = require("../models/budgetModel");
const Expense = require("../models/Expense");

// Create or Update Budget
const setBudget = async (req, res) => {
    try {
        const { amount } = req.body;

        const month = new Date().toISOString().slice(0, 7);

        let budget = await Budget.findOne({
            userId: req.user.id,
            month
        });

        if (budget) {
            budget.amount = amount;
            await budget.save();
        } else {
            budget = await Budget.create({
                userId: req.user.id,
                month,
                amount
            });
        }

        res.json({
            message: "Budget Saved Successfully",
            budget
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Current Budget
const getCurrentBudget = async (req, res) => {
    try {
        const month = new Date().toISOString().slice(0, 7);

        const budget = await Budget.findOne({
            userId: req.user.id,
            month
        });

        const expenses = await Expense.find({
            userId: req.user.id
        });

        const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0);

        res.json({
            budget: budget ? budget.amount : 0,
            spent,
            remaining: budget ? budget.amount - spent : 0
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    setBudget,
    getCurrentBudget
};