
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: true
    },
    phone:{
        type: String,
        required: true
    },
    age:{
        type: Number,
        required: true,
        min: 18,
        max:60
    }
})

const userModel = mongoose.model("user", userSchema)
userModel.syncIndexes();
export default userModel