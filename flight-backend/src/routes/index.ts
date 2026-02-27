import express from "express";
import { createSearch } from "../Controllers/search.controller";
import { selectFlight } from "../Controllers/flight.controller";
import { createBooking } from "../Controllers/booking.controller";

const router = express.Router();

router.post("/search", createSearch);
router.post("/flight/select", selectFlight);
router.post("/booking", createBooking);

export default router;