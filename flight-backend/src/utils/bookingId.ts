import { v4 as uuid } from "uuid";

export const generateBookingId = () => {
  return "BK-" + Date.now() + "-" + uuid().slice(0, 5);
};