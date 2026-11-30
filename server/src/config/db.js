import mongoose from 'mongoose';

mongoose.connection.on('connected', () => console.log('MongoDB connected'));
mongoose.connection.on('disconnected', () => console.log('MongoDB disconnected'));

export async function connectDB() {
    const db_uri = process.env.MONGODB_URI;

    try {
        await mongoose.connect(db_uri);
    } catch (error) {
        console.log("Error in connecting:", error);
        process.exit(1)
    }
}