import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const { Schema } = mongoose;

// Define a schema
const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minLength: 6
        },
        current_bal: {
            type: Number,
            required: true,
            default: 0
        },
        total_inc: {
            type: Number,
            required: true,
            default: 0
        },
        total_exp: {
            type: Number,
            required: true,
            default: 0
        }
    },
    { timestamps: true }
);

// pre-save hook for password hashing
userSchema.pre('save', async function () {
    if (!this.isModified("password")) {
        return;
    } else {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    }
});

// compile schema into model
export default mongoose.model('User', userSchema);