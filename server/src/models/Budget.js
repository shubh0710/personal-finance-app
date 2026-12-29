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
            required: true,
            enum: ["#277C78", "#F2CDAC", "#82C9D7", "#626070", "#C94736", "#826CB0", "#AF81BA", "#597C7C", "#93674F", "#934F6F", "#3F82B2", "#97A0AC", "#7F9161", "#CAB361", "#BE6C49"],
            uppercase: true,
            trim: true
        }
    },
    { timestamps: true }
);

budgetSchema.index(
    { userId: 1, category: 1 },
    { unique: true }
);

export default mongoose.model("Budget", budgetSchema);