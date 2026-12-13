import mongoose from "mongoose";

const schema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    role: {
        type: String,
        trim: true,
        enum: ["student", "teacher", "admin"],
        required: true,
        default: "student"
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        trim: true
    },
    email: {
        type: String,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
        unique: true,
        lowercase: true,
        required: true
    },
    phone:{
        type:String,
        required:true,
        trim:true,
        minlength:10
    },
    password: {
        type: String,
        required: true
    }
},
{ timestamps: true }
);

const User = mongoose.model("user", schema);
export default User;
