import { selectFlightService } from "../services/flight.service";

export const selectFlight = async (req: any, res: any) => {
  try {
    const result = await selectFlightService(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};