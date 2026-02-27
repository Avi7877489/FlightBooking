# Flight Backend

This is the Node.js/Express backend for the flight booking application.

## Running

1. Install dependencies:

```bash
cd flight-backend
npm install
```

2. Copy `.env` file and set `MONGO_URI` (provided in repo) and optionally `PORT`.

3. Start the server in development mode:

```bash
npx ts-node-dev src/app.ts
```

The API will be available at `http://localhost:5000/api`.

## Available endpoints

- `POST /api/search` – perform a flight search. Request body should include `source`, `destination`, and `departureDate`.
- `POST /api/flight/select` – save a selected flight. Payload: `{ searchId, journeyKey?, flightKey, fareId }`. The `journeyKey` field is optional; the service will infer it if missing.
- `POST /api/booking` – create a booking. Payload: `{ searchId, traveller: { name, email, phone, dob?, gender?, passport? } }`.

Data is stored in MongoDB using Mongoose models.
