import { createBookingService } from "../services/booking.service";

export const createBooking = async (req: any, res: any) => {
  try {
    const booking = await createBookingService(req.body);
    res.json({ message: "Booking Confirmed", booking });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};