import express from "express";
import { getTransactions } from "../controllers/transactionController.js";
import { attachDemoUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(attachDemoUser);

router.get('/', getTransactions);

export default router;