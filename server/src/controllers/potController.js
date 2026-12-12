import mongoose from "mongoose";
import Pot from "../models/Pot.js";
import User from "../models/User.js";

const themeOptions = ["#277C78", "#F2CDAC", "#82C9D7", "#626070", "#C94736", "#826CB0", "#AF81BA", "#597C7C", "#93674F", "#934F6F", "#3F82B2", "#97A0AC", "#7F9161", "#CAB361", "#BE6C49"];

export async function getPots(req, res, next) {
    try {
        const filter = { userId: req.user._id };

        const pots = await Pot.find(filter);

        res.status(200).json({
            success: true,
            count: pots.length,
            data: pots
        });
    } catch (error) {
        next(error);
    }
};

export async function createPot(req, res, next) {
    try {
        const { name, target, theme } = req.body;

        const userId = req.user._id;

        if (!name || !target || !theme) {
            return res.status(400).json({ message: "Name, target and theme are required" });
        }

        if (!themeOptions.includes(theme)) {
            return res.status(400).json({ message: "Invalid theme selected from the dropdown" });
        }

        if (typeof target !== "number" || Number.isNaN(target) || target < 1) {
            return res.status(400).json({ message: "Target must be at least 1" });
        }

        const newPot = await Pot.create({ userId, name, target, theme });

        res.status(201).json({
            success: true,
            data: newPot
        });
    } catch (error) {
        next(error);
    }
};

export async function updatePot(req, res, next) {
    try {
        const potId = req.params.id;
        const { name, target, theme } = req.body;
        const userId = req.user._id;

        const updates = {};

        if (name !== undefined) {
            if (name.trim() === "") {
                return res.status(400).json({ message: "Name cannot be empty" });
            }
            updates.name = name;
        }

        if (target !== undefined) {
            if (typeof target !== "number" || Number.isNaN(target) || target < 1) {
                return res.status(400).json({ message: "Target must be at least 1" });
            }
            updates.target = target;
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

        const updatedPot = await Pot.findOneAndUpdate(
            { _id: potId, userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!updatedPot) {
            return res.status(404).json({ message: "Pot not found" });
        }

        res.status(200).json({
            success: true,
            data: updatedPot
        });
    } catch (error) {
        next(error);
    }
};

export async function deletePot(req, res, next) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const potId = req.params.id;
        const userId = req.user._id;

        const deletedPot = await Pot.findOneAndDelete(
            { _id: potId, userId },
            { session }
        );

        if (!deletedPot) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: "Pot not found" });
        }

        if (deletedPot.total > 0) {
            const addAmountToBalance = await User.findOneAndUpdate(
                { _id: userId },
                { $inc: { current_bal: deletedPot.total } },
                { new: true, runValidators: true, session }
            );

            if (!addAmountToBalance) {
                await session.abortTransaction();
                session.endSession();
                return res.status(404).json({ message: "User not found" });
            };
        };

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({
            success: true,
            message: "Pot deleted"
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};

export async function addMoneyToPot(req, res, next) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const potId = req.params.id;
        const { amount } = req.body;
        const userId = req.user._id

        if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Amount must be greater than 0" });
        }

        const moneyAddedToPot = await Pot.findOneAndUpdate(
            { _id: potId, userId },
            { $inc: { total: amount } },
            { new: true, runValidators: true, session }
        );

        if (!moneyAddedToPot) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: "Pot not found" });
        };

        const balanceDecInUser = await User.findOneAndUpdate(
            { _id: userId, current_bal: { $gte: amount } },
            { $inc: { current_bal: -amount } },
            { new: true, runValidators: true, session }
        );

        if (!balanceDecInUser) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Insufficient Balance" });
        };

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({
            success: true,
            data: { moneyAddedToPot, balanceDecInUser }
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};

export async function withdrawMoneyFromPot(req, res, next) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const potId = req.params.id;
        const { amount } = req.body;
        const userId = req.user._id;

        if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Amount must be greater than 0" });
        }

        const moneyWithdrawnFromPot = await Pot.findOneAndUpdate(
            { _id: potId, userId, total: { $gte: amount } },
            { $inc: { total: -amount } },
            { new: true, runValidators: true, session }
        );

        if (!moneyWithdrawnFromPot) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Insufficient funds in pot" });
        };

        const balanceIncInUser = await User.findOneAndUpdate(
            { _id: userId },
            { $inc: { current_bal: amount } },
            { new: true, runValidators: true, session }
        );

        if (!balanceIncInUser) {
            await session.abortTransaction();
            session.endSession();
            return res.status(404).json({ message: "User not found" })
        };

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({
            success: true,
            data: { moneyWithdrawnFromPot, balanceIncInUser }
        });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};