export const flattenFlights = (data: any) => {
  const journeys = data.data.result.journeys;
  const sectors = data.data.result.sectors;

  // result is an object keyed by journeyKey, each value is an array of flights
  const result: any = {};

  for (const journeyKey in journeys) {
    const sectorKey = journeys[journeyKey].sector;
    const sectorData = sectors[sectorKey];

    if (!sectorData) continue;

    result[journeyKey] = Object.entries(sectorData).map(
      ([flightKey, value]: any) => {
        const first = value.flights[0];
        const last = value.flights[value.flights.length - 1];

        const duration = value.flights.reduce(
          (sum: number, f: any) => sum + f.durationInMin,
          0
        );

        return {
          journeyKey,
          flightKey,
          flightNumber: first.fltNo || "",
          airline: value.otherDetails.airline[0],
          origin: first.departureAirport.code,
          destination: last.arrivalAirport.code,
          departureTime: first.departureAirport.time,
          arrivalTime: last.arrivalAirport.time,
          stops: value.otherDetails.totalStops,
          duration,
          fares: value.fares.map((fare: any) => ({
            fareId: fare.fareId,
            pricePerAdult: Number(fare.price.pricePerAdult),
            cabinType: fare.fareIdentifiers.cabinType,
            brand: fare.fareIdentifiers.brandName,
            availableSeats: fare.fareIdentifiers.availableSeatCount,
            refundable: fare.refundable
          })),
          fullData: value
        };
      }
    );
  }

  return result;
};