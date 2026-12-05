import mongoose from "mongoose";

const connectDB=async ()=>{
    await mongoose.connect("mongodb://localhost:27017/NextStep");
    console.log("Database Connection Successfully");
    
}

export default connectDB;