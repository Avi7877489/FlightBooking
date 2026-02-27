"use client";

import React, { createContext, useState, useContext } from "react";

interface Traveller {
  name: string;
  email: string;
  phone: string;
  dob?: string;
  gender?: string;
  passport?: string;
}

interface FlightSelection {
  searchId: string;
  journeyKey: string;
  flightKey: string;
  fareId: string;
  flight?: any;
  fare?: any;
}

interface BookingContextType {
  searchId: string | null;
  setSearchId: (id: string) => void;
  selected: FlightSelection | null;
  setSelected: (s: FlightSelection) => void;
  traveller: Traveller | null;
  setTraveller: (t: Traveller) => void;
  reset: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [searchId, setSearchId] = useState<string | null>(null);
  const [selected, setSelected] = useState<FlightSelection | null>(null);
  const [traveller, setTraveller] = useState<Traveller | null>(null);

  const reset = () => {
    setSearchId(null);
    setSelected(null);
    setTraveller(null);
  };

  return (
    <BookingContext.Provider
      value={{ searchId, setSearchId, selected, setSelected, traveller, setTraveller, reset }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
};
