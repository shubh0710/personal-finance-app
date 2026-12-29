import express from "express";
import { attachDemoUser } from "../middlewares/authMiddleware.js";
import { createBudget, deleteBudget, getBudgets, updateBudget } from "../controllers/budgetController.js";

const router = express.Router();

router.use(attachDemoUser);

router.get('/', getBudgets);

router.post('/', createBudget);

router.patch('/:id', updateBudget);

router.delete('/:id', deleteBudget);

export default router;