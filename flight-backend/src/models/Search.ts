import mongoose from "mongoose";

const searchSchema = new mongoose.Schema(
  {
    searchId: String,
    source: String,
    destination: String,
    departureDate: Date
  },
  { timestamps: true }
);

export default mongoose.model("Search", searchSchema);