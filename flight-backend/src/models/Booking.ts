import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    bookingId: String,
    searchId: String,
    traveller: Object,
    flights: [Object],
    lockedPrice: Number
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);