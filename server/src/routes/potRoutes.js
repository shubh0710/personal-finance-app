import express from "express";
import { getPots, createPot, updatePot, deletePot, addMoneyToPot, withdrawMoneyFromPot } from "../controllers/potController.js";
import { attachDemoUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(attachDemoUser);

router.get('/', getPots);

router.post('/', createPot);

router.patch('/:id', updatePot);

router.patch('/:id/add', addMoneyToPot);

router.patch('/:id/withdraw', withdrawMoneyFromPot);

router.delete('/:id', deletePot);

export default router;