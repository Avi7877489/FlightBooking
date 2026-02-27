"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import API from "../services/api";
import FlightCard from "../components/FlightCard";
import { useBooking } from "../context/BookingContext";

interface FormData {
  source: string;
  destination: string;
  departureDate: string;
}

export default function SearchPage() {
  const { register, handleSubmit } = useForm<FormData>();
  const [flights, setFlights] = useState<any[]>([]);
  const [stopsFilter, setStopsFilter] = useState<number[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);

  const { searchId, setSearchId, setSelected } = useBooking();
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    try {
      const res = await API.post("/search", data);
      setSearchId(res.data.searchId);
      const got = res.data.flights || [];
      setFlights(got);
      const prices = got.map((f: any) => f.fares[0]?.pricePerAdult || 0);
      if (prices.length) {
        setPriceRange([Math.min(...prices), Math.max(...prices)]);
      }
    } catch (err: any) {
      console.error(err);
      alert("Search failed");
    }
  };

  const handleSelect = async (flight: any, fare: any) => {
    if (!searchId) {
      alert("No search identifier available");
      return;
    }

    try {
      await API.post("/flight/select", {
        searchId,
        journeyKey: flight.journeyKey,
        flightKey: flight.flightKey,
        fareId: fare.fareId,
      });
    } catch (err: any) {
      console.error("Failed to save selected flight", err);
    }

    setSelected({
      searchId,
      journeyKey: flight.journeyKey,
      flightKey: flight.flightKey,
      fareId: fare.fareId,
      flight,
      fare,
    });
    router.push("/booking");
  };

  return (
    <>
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-40 shadow-sm">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">✈️</span>
            <h1 className="text-lg font-bold text-primary">SkyWings</h1>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-12">
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Search Flights</h1>
          <p className="opacity-90">Find and book your next adventure</p>
        </div>
      </section>

      <div className="container py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="card-header">
                <h3>✨ Filters</h3>
              </div>
              <div className="card-body space-y-6">
                <div>
                  <label className="label">Stops</label>
                  <div className="space-y-2">
                    {[0, 1, 2].map((stops) => (
                      <label key={stops} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={stopsFilter.includes(stops)}
                          onChange={() =>
                            setStopsFilter((prev) =>
                              prev.includes(stops) ? prev.filter((x) => x !== stops) : [...prev, stops]
                            )
                          }
                          className="w-4 h-4 rounded border-neutral-300 text-primary"
                        />
                        <span className="ml-2 text-sm text-neutral-700">
                          {stops === 0 && "Non-stop"}
                          {stops === 1 && "1 Stop"}
                          {stops === 2 && "2+ Stops"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label">Price Range (₹)</label>
                  <div className="space-y-3">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="input text-sm"
                      placeholder="Min"
                    />
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="input text-sm"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="card mb-8">
              <div className="card-body">
                <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-4 gap-4">
                  <div className="form-group md:col-span-1">
                    <label className="label">From</label>
                    <input {...register("source")} className="input" placeholder="e.g., DEL" required />
                  </div>
                  <div className="form-group md:col-span-1">
                    <label className="label">To</label>
                    <input {...register("destination")} className="input" placeholder="e.g., SHJ" required />
                  </div>
                  <div className="form-group md:col-span-1">
                    <label className="label">Date</label>
                    <input type="date" {...register("departureDate")} className="input" required />
                  </div>
                  <div className="form-group md:col-span-1 flex gap-2">
                    <button type="submit" className="btn btn-primary w-full mt-6">
                      🔍 Search
                    </button>
                  </div>
                </form>
                <p className="text-xs text-neutral-500 mt-4">💡 Tip: Try DEL ↔ SHJ on March 2 or 5</p>
              </div>
            </div>

            {flights.length > 0 && (
              <div className="mb-4 px-2">
                <p className="text-sm font-medium text-neutral-600">📎 {flights.length} flight{flights.length > 1 ? "s" : ""} available</p>
              </div>
            )}

            <div className="space-y-4">
              {flights
                .filter((flight) => {
                  if (stopsFilter.length) {
                    const stops = flight.stops;
                    const check = stops >= 2 ? 2 : stops;
                    if (!stopsFilter.includes(check)) return false;
                  }
                  const price = flight.fares[0]?.pricePerAdult || 0;
                  if (priceRange[0] !== 0 || priceRange[1] !== 0) {
                    if (price < priceRange[0] || price > priceRange[1]) return false;
                  }
                  return true;
                })
                .map((flight: any, idx: number) => (
                  <FlightCard key={`${flight.flightKey}-${idx}`} flight={flight} onSelect={handleSelect} />
                ))}

              {flights.length === 0 && (
                <div className="text-center py-12 card">
                  <div className="text-4xl mb-4">✈️</div>
                  <p className="text-neutral-600">Search for flights to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
