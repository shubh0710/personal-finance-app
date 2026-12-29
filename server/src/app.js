import express from "express";
import cors from "cors";
import transactionRoutes from "./routes/transactionRoutes.js";
import potRoutes from "./routes/potRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/transactions', transactionRoutes);

app.use('/api/pots', potRoutes);

app.use('/api/budgets', budgetRoutes);

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK' })
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
});

app.use((err, req, res, next) => {
    res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' })
});

export default app;