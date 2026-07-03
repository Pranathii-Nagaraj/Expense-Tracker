const Expense = require("../models/Expense");


const addExpense = async (req, res) => {
    try {
        const expense = await Expense.create({
            userId: req.user.id,
            title: req.body.title,
            amount: req.body.amount,
            category: req.body.category,
            date: req.body.date,
            notes: req.body.notes
        });

        res.status(201).json({
            message: "Expense Added Successfully",
            expense
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Expenses
const getExpenses = async (req, res) => {
    try {
        const query = {
            userId: req.user.id
        };

        if (req.query.category) {
            query.category = req.query.category;
        }

        if (req.query.from && req.query.to) {
            query.date = {
                $gte: new Date(req.query.from),
                $lte: new Date(req.query.to)
            };
        }

        const expenses = await Expense.find(query);

        res.json(expenses);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Expense
const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            req.body,
            { new: true }
        );

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json({
            message: "Expense Updated Successfully",
            expense
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Expense
const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.json({
            message: "Expense Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getExpenseSummary = async (req, res) => {
    try {
        const expenses = await Expense.find({ userId: req.user.id });

        const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

        res.json({
            totalExpense: total
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMonthlySummary = async (req, res) => {
    try {
        const currentDate = new Date();

        const firstDay = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            1
        );

        const lastDay = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() + 1,
            0
        );

        const expenses = await Expense.find({
            userId: req.user.id,
            date: {
                $gte: firstDay,
                $lte: lastDay
            }
        });

        const totalExpense = expenses.reduce(
            (sum, expense) => sum + expense.amount,
            0
        );

        const totalCount = expenses.length;

        const categoryBreakdown = {};

        expenses.forEach((expense) => {
            if (categoryBreakdown[expense.category]) {
                categoryBreakdown[expense.category] += expense.amount;
            } else {
                categoryBreakdown[expense.category] = expense.amount;
            }
        });

        res.json({
            totalExpense,
            totalCount,
            categoryBreakdown
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense,
    getExpenseSummary,
    getMonthlySummary
};
