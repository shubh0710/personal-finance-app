import User from "../models/User.js";

export async function attachDemoUser(req, res, next) {
    try {
        const demoUser = await User.findOne();

        if (!demoUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = demoUser;
        next();
    } catch (error) {
        next(error);
    }
};