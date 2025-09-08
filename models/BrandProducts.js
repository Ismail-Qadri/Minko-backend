import mongoose from "mongoose";

const brandProductSchema = new mongoose.Schema({
	name: { type: String, required: true },
	description: { type: String },
	price: { type: Number, required: true },
	images: [{ type: String }],
	category: { type: String },
	commission: { type: Number },
	brand: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
	deliveryInstructions: { type: String },
}, { timestamps: true });

export default mongoose.model("BrandProduct", brandProductSchema);
