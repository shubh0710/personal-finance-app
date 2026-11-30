import mongoose from "mongoose";
const { Schema } = mongoose;

const budgetSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        category: {
            type: String,
            required: true,
            enum: ["Entertainment", "Bills", "Groceries", "Dining Out", "Transportation", "Personal Care", "Education", "Lifestyle", "Shopping", "General"]
        },
        max_spend: {
            type: Number,
            required: true,
            min: 1
        },
        theme: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

budgetSchema.index(
    { userId: 1, category: 1 },
    { unique: true }
);

export default mongoose.model("Budget", budgetSchema);