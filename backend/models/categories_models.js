import mongoose from "mongoose";
const Categories_schema = mongoose.Schema({
    name: {
        type: String,
        trim: true,
        unique: true,
        require: true
    },
    description: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ["active", "inActive"],
        default: "active"
    }
},
    { timestamps: true }
);

const Categories_models = mongoose.model("categories", Categories_schema);

export default Categories_models;