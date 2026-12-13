import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true, trim: true, minLength: 2, maxLength: 50 },
    },
    { timestamps: true }
);

export default mongoose.model("Category", categorySchema);