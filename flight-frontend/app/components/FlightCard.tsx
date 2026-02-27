interface Props {
  flight: any;
  onSelect?: (flight: any, fare: any) => void;
}

export default function FlightCard({ flight, onSelect }: Props) {
  // determine cheapest fare
  const fares = flight.fares || [];
  const cheapest = fares.reduce(
    (p: any, c: any) => (c.pricePerAdult < p.pricePerAdult ? c : p),
    fares[0] || {}
  );

  const handleClick = () => {
    if (onSelect && cheapest) {
      onSelect(flight, cheapest);
    }
  };

  const depTime = new Date(flight.departureTime);
  const arrTime = new Date(flight.arrivalTime);
  const durationHours = Math.floor(flight.duration / 60);
  const durationMins = flight.duration % 60;

  const stopsText =
    flight.stops === 0
      ? "Non-stop"
      : flight.stops === 1
      ? "1 Stop"
      : `${flight.stops} Stops`;

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="card-body">
        <div className="grid grid-cols-5 gap-4 items-center">
          {/* Airline Logo & Name */}
          <div className="col-span-1">
            <div className="text-3xl mb-2">✈️</div>
            <p className="font-medium text-sm text-neutral-900">{flight.airline}</p>
            <p className="text-xs text-neutral-500">{flight.flightNumber}</p>
          </div>

          {/* Journey Info */}
          <div className="col-span-2">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-lg font-bold text-neutral-900">{depTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
                <p className="text-xs text-neutral-600">{flight.origin}</p>
              </div>
              <div className="text-center flex-1">
                <p className="text-xs text-neutral-500">{durationHours}h {durationMins}m</p>
                <div className="w-full h-px bg-neutral-300 my-1"></div>
                <p className="text-xs text-neutral-500">{stopsText}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-neutral-900">{arrTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
                <p className="text-xs text-neutral-600">{flight.destination}</p>
              </div>
            </div>
          </div>

          {/* Price & Booking */}
          <div className="col-span-2 flex flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-xs text-neutral-500 mb-1">{cheapest.cabinType}</p>
              <p className="text-2xl font-bold text-primary">₹{cheapest.pricePerAdult.toLocaleString()}</p>
              <p className="text-xs text-neutral-500 mt-1">per adult</p>
            </div>
            <button onClick={handleClick} className="btn btn-success btn-sm w-full">
              Select Flight →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}