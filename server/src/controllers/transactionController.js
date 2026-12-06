import Transaction from '../models/Transaction.js';
import User from '../models/User.js';

export async function getTransactions(req, res, next) {
    try {
        const demoUser = await User.findOne();

        if (!demoUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const filter = { userId: demoUser._id };

        const { category, sort, search, page = 1, limit = 10 } = req.query;

        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);

        const skip = (pageNum - 1) * limitNum;

        if (category && category !== "All Transactions") {
            filter.category = category;
        };

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        const sortOptions = {
            'latest': { date: -1 },
            'oldest': { date: 1 },
            'a-to-z': { name: 1 },
            'z-to-a': { name: -1 },
            'highest': { amount: -1 },
            'lowest': { amount: 1 }
        };

        const currentSort = sortOptions[sort] || sortOptions['latest'];

        const [transactions, totalTransactions] = await Promise.all([
            Transaction.find(filter).sort(currentSort).skip(skip).limit(limitNum).collation({ locale: 'en', strength: 2 }),
            Transaction.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions,
            totalPages: Math.max(1, Math.ceil(totalTransactions / limitNum))
        });
    } catch (error) {
        next(error);
    }
};