import flightsData from "../data/flights.json";
import SelectedFlight from "../models/SelectedFlight";

export const selectFlightService = async (body: any) => {
  const { searchId, flightKey, fareId } = body;
  let { journeyKey } = body;

  // If journeyKey is not provided, try to find it from the data
  if (!journeyKey) {
    const journeys = flightsData.data.result.journeys as Record<string, any>;
    const sectors = flightsData.data.result.sectors as Record<string, any>;
    for (const jKey in journeys) {
      const sectorKey = journeys[jKey].sector;
      const sector = sectors[sectorKey];
      if (sector && flightKey in sector) {
        journeyKey = jKey;
        break;
      }
    }
  }

  if (!journeyKey) {
    throw new Error("Journey key missing and could not be inferred");
  }

  const sectorKey = (flightsData.data.result.journeys as Record<string, any>)[journeyKey].sector;
  const sector = (flightsData.data.result.sectors as Record<string, any>)[sectorKey];
  const flight = sector[flightKey as keyof typeof sector] as any;

  if (!flight) throw new Error("Flight not found");

  const fare = flight.fares.find((f: any) => f.fareId === fareId);
  if (!fare) throw new Error("Fare not found");
  if (fare.fareIdentifiers.availableSeatCount <= 0) throw new Error("No seats available");

  await SelectedFlight.create({
    searchId,
    journeyKey,
    flightKey,
    fullFlightData: flight,
    selectedFare: fare
  });

  return { message: "Flight selected" };
};