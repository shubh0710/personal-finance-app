import mongoose from "mongoose";
const { Schema } = mongoose;

const transactionSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        avatar: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            required: true,
            enum: ["Entertainment", "Bills", "Groceries", "Dining Out", "Transportation", "Personal Care", "Education", "Lifestyle", "Shopping", "General"]
        },
        date: {
            type: Date,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        recurring: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

transactionSchema.index({ userId: 1, date: -1 });

export default mongoose.model("Transaction", transactionSchema);