import mongoose from "mongoose";

const selectedFlightSchema = new mongoose.Schema(
  {
    searchId: String,
    journeyKey: String,
    flightKey: String,
    fullFlightData: Object,
    selectedFare: Object
  },
  { timestamps: true }
);

export default mongoose.model("SelectedFlight", selectedFlightSchema);