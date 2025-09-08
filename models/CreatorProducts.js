import mongoose from "mongoose";

const creatorProductSchema = new mongoose.Schema({
	name: { type: String, required: true },
	description: { type: String },
	price: { type: Number, required: true },
	images: [{ type: String }],
	category: { type: String },
	creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

export default mongoose.model("CreatorProduct", creatorProductSchema);
