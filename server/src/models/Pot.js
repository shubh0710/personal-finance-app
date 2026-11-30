import mongoose from "mongoose";
const { Schema } = mongoose;

const potSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        name: {
            type: String,
            required: true,
            trim: true,
            maxLength: 30
        },
        target: {
            type: Number,
            required: true,
            min: 1
        },
        total: {
            type: Number,
            default: 0,
            min: 0
        },
        theme: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

export default mongoose.model("Pot", potSchema);