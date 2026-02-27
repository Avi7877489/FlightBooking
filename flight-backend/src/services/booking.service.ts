import SelectedFlight from "../models/SelectedFlight";
import Booking from "../models/Booking";
import { generateBookingId } from "../utils/bookingId";

export const createBookingService = async (body: any) => {
  const { searchId, traveller } = body;

  const selectedFlights = await SelectedFlight.find({ searchId });

  if (!selectedFlights.length)
    throw new Error("No selected flights");

  const bookingId = generateBookingId();

  let totalPrice = 0;

  selectedFlights.forEach((sf: any) => {
    totalPrice += Number(sf.selectedFare.price.pricePerAdult);
  });

  const booking = await Booking.create({
    bookingId,
    searchId,
    traveller,
    flights: selectedFlights.map((sf: any) => sf.fullFlightData),
    lockedPrice: totalPrice
  });

  return booking;
};