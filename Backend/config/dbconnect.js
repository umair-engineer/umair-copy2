
import mongoose from "mongoose";

const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/umarrrr");
        console.log("Database is connected");
    } catch (error) {
        console.log("Database connection error:", error.message);
    }
}

export default connectdb;














