import { searchFlights } from "../services/search.service";

export const createSearch = async (req: any, res: any) => {
  try {
    const result = await searchFlights(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};