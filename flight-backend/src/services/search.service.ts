import flightsData from "../data/flights.json";
import Search from "../models/Search";
import { flattenFlights } from "../utils/flattenFlights";
import { v4 as uuidv4 } from "uuid";

export const searchFlights = async (body: any) => {
  const { source, destination, departureDate } = body;

  // use static ID from file for this demo, or generate a new one
  let searchId = flightsData.data.searchId;
  if (!searchId) {
    // generate random id if file doesn't provide it
    searchId = uuidv4();
  }

  // flatten the data and include journeyKey on each flight
  const flightsByJourney = flattenFlights(flightsData);

  // convert to a simple array of flights for easier consumption
  const allFlights: any[] = [];
  Object.entries(flightsByJourney).forEach(([journeyKey, arr]: any) => {
    arr.forEach((f: any) => {
      allFlights.push(f);
    });
  });

  // simple filtering by origin/destination/date if provided
  let filtered = allFlights;
  if (source) {
    filtered = filtered.filter((f) => f.origin.toUpperCase() === source.toUpperCase() || f.origin === source);
  }
  if (destination) {
    filtered = filtered.filter((f) => f.destination.toUpperCase() === destination.toUpperCase() || f.destination === destination);
  }
  if (departureDate) {
    const target = new Date(departureDate).toDateString();
    filtered = filtered.filter(
      (f) => new Date(f.departureTime).toDateString() === target
    );
  }

  // if filters resulted in no flights, return all flights instead
  if (filtered.length === 0) {
    filtered = allFlights;
  }

  // store the search parameters for later reference
  await Search.create({
    searchId,
    source,
    destination,
    departureDate
  });

  return { searchId, flights: filtered };
};