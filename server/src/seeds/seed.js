import 'dotenv/config';
import fs from 'fs';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import Budget from '../models/Budget.js';
import Pot from '../models/Pot.js';

try {
    await connectDB();

    await Promise.all([
        User.deleteMany({}),
        Transaction.deleteMany({}),
        Budget.deleteMany({}),
        Pot.deleteMany({})
    ]);

    const rawData = JSON.parse(fs.readFileSync(new URL('./data.json', import.meta.url), 'utf8'));

    const demoUser = await User.create({
        name: 'Shubh',
        email: 's.shubh0710@gmail.com',
        password: '@Shubh0710_',
        current_bal: rawData.balance.current,
        total_inc: rawData.balance.income,
        total_exp: rawData.balance.expenses
    })

    const transactions = rawData.transactions.map((t) => ({ ...t, userId: demoUser._id }));

    const budget = rawData.budgets.map((b) => ({
        userId: demoUser._id,
        category: b.category,
        max_spend: b.maximum,
        theme: b.theme
    }));

    const pot = rawData.pots.map((p) => ({ ...p, userId: demoUser._id }));

    await Promise.all([
        Transaction.insertMany(transactions),
        Budget.insertMany(budget),
        Pot.insertMany(pot)
    ]);

    console.log("Database seeded successfully");
    process.exit(0);
} catch (error) {
    console.log("Error seeding db:", error);
    process.exit(1);
};