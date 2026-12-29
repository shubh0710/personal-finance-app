import Budget from "../models/Budget.js";
import Transaction from "../models/Transaction.js";

const themeOptions = ["#277C78", "#F2CDAC", "#82C9D7", "#626070", "#C94736", "#826CB0", "#AF81BA", "#597C7C", "#93674F", "#934F6F", "#3F82B2", "#97A0AC", "#7F9161", "#CAB361", "#BE6C49"];
const categoryOptions = ["Entertainment", "Bills", "Groceries", "Dining Out", "Transportation", "Personal Care", "Education", "Lifestyle", "Shopping", "General"];

export async function getBudgets(req, res, next) {
    try {
        const userId = req.user._id;

        const budgets = await Budget.find({ userId });

        const enrichedBudgets = await Promise.all(
            budgets.map(async (budget) => {
                const transactions = await Transaction.find({
                    userId,
                    category: budget.category
                }).sort({ date: -1 });

                const spent = transactions.reduce((sum, tx) => {
                    return tx.amount < 0 ? sum + Math.abs(tx.amount) : sum;
                }, 0);

                const latestTransactions = transactions.slice(0, 3);

                return {
                    ...budget.toObject(),
                    spent: Number(spent.toFixed(2)),
                    latestTransactions
                };
            })
        );

        res.status(200).json({
            success: true,
            count: enrichedBudgets.length,
            data: enrichedBudgets
        });
    } catch (error) {
        next(error);
    }
};

export async function createBudget(req, res, next) {
    try {
        const { category, max_spend, theme } = req.body;
        const userId = req.user._id;

        if (!category || !max_spend || !theme) {
            return res.status(400).json({ message: "Category, Max_spend and theme are required" });
        }

        if (!themeOptions.includes(theme)) {
            return res.status(400).json({ message: "Invalid theme selected from the dropdown" });
        }

        if (!categoryOptions.includes(category)) {
            return res.status(400).json({ message: "Invalid category selected from the dropdown" })
        }

        if (typeof max_spend !== "number" || Number.isNaN(max_spend) || max_spend < 1) {
            return res.status(400).json({ message: "Max_spend must be atleast 1" });
        }

        const newBudget = await Budget.create({ userId, category, max_spend, theme });

        res.status(201).json({
            success: true,
            data: newBudget
        })
    } catch (error) {
        next(error);
    }
};

export async function updateBudget(req, res, next) {
    try {
        const budgetId = req.params.id;
        const { category, max_spend, theme } = req.body;
        const userId = req.user._id;

        const updates = {};

        if (category !== undefined) {
            if (!categoryOptions.includes(category)) {
                return res.status(400).json({ message: "Invalid category selected from the dropdown" });
            }
            updates.category = category;
        }

        if (max_spend !== undefined) {
            if (typeof max_spend !== "number" || Number.isNaN(max_spend) || max_spend < 1) {
                return res.status(400).json({ message: "Max_spend must be atleast 1" });
            }
            updates.max_spend = max_spend;
        }

        if (theme !== undefined) {
            if (!themeOptions.includes(theme)) {
                return res.status(400).json({ message: "Invalid theme selected from the dropdown" });
            }
            updates.theme = theme;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "Please provide atleast one field to update" });
        }

        const updateBudget = await Budget.findOneAndUpdate(
            { _id: budgetId, userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!updateBudget) {
            return res.status(404).json({ message: "Budget not found" });
        }

        res.status(200).json({
            success: true,
            data: updateBudget
        });
    } catch (error) {
        next(error);
    }
};

export async function deleteBudget(req, res, next) {
    try {
        const budgetId = req.params.id;
        const userId = req.user._id;

        const deletedBudget = await Budget.findOneAndDelete(
            { _id: budgetId, userId }
        );

        if (!deletedBudget) {
            return res.status(404).json({ message: "Budget not found" });
        }

        res.status(200).json({
            success: true,
            message: "Budget Deleted"
        });
    } catch (error) {
        next(error);
    }
};