"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useBooking } from "../context/BookingContext";
import API from "../services/api";

interface TravellerForm {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  passport?: string;
}

export default function BookingPage() {
  const { register, handleSubmit } = useForm<TravellerForm>();
  const { searchId, selected, setTraveller, reset } = useBooking();
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState<any>(null);

  const onSubmit = async (data: TravellerForm) => {
    if (!searchId) {
      alert("No search context available");
      return;
    }
    setTraveller(data);
    setLoading(true);
    try {
      const res = await API.post("/booking", {
        searchId,
        traveller: data
      });
      setConfirmation(res.data.booking);
      // clear context after booking
      reset();
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Booking failed");
    }
    setLoading(false);
  };

  if (confirmation) {
    return (
      <>
        {/* Header */}
        <header className="bg-white border-b border-neutral-200 sticky top-0 z-40 shadow-sm">
          <div className="container h-16 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">✈️</span>
              <h1 className="text-lg font-bold text-primary">SkyWings</h1>
            </div>
          </div>
        </header>

        {/* Confirmation */}
        <section className="bg-gradient-to-r from-success to-emerald-600 text-white py-16">
          <div className="container text-center">
            <div className="text-6xl mb-4">✅</div>
            <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-xl opacity-90">Your flight is now reserved</p>
          </div>
        </section>

        <div className="container py-12">
          <div className="max-w-2xl mx-auto card">
            <div className="card-header bg-emerald-50 border-b-2 border-emerald-200">
              <h2>Booking Confirmation Details</h2>
            </div>
            <div className="card-body space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Booking Reference</p>
                  <p className="text-2xl font-bold text-primary">{confirmation.bookingId}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Total Price</p>
                  <p className="text-2xl font-bold text-success">₹{confirmation.lockedPrice.toLocaleString()}</p>
                </div>
              </div>

              <div className="pt-6 border-t">
                <p className="text-sm text-neutral-600 mb-4">Status</p>
                <div className="flex items-center gap-2">
                  <span className="badge badge-success">✓ Confirmed</span>
                  <span className="text-sm text-neutral-600">Your booking has been confirmed</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <a href="/" className="btn btn-primary w-full">
                ← Back to Home
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!selected || !searchId) {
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
        <div className="container py-12 text-center">
          <p className="text-neutral-600 mb-4">No flight selected</p>
          <a href="/search" className="btn btn-primary">← Go back to search</a>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-40 shadow-sm">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">✈️</span>
            <h1 className="text-lg font-bold text-primary">SkyWings</h1>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-12">
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Complete Your Booking</h1>
          <p className="opacity-90">Enter your details to finalize your flight reservation</p>
        </div>
      </section>

      <div className="container py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Flight Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="card-header">
                <h3>✈️ Flight Summary</h3>
              </div>
              <div className="card-body space-y-4">
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Route</p>
                  <p className="font-bold">{selected.flight.origin} → {selected.flight.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Airline</p>
                  <p className="font-bold">{selected.flight.airline}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Departure</p>
                  <p className="font-semibold text-primary">{new Date(selected.flight.departureTime).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 mb-1">Arrival</p>
                  <p className="font-semibold">{new Date(selected.flight.arrivalTime).toLocaleString()}</p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-neutral-600 mb-1">Fare</p>
                  <p className="text-2xl font-bold text-primary">₹{selected.fare.pricePerAdult.toLocaleString()}</p>
                  <p className="text-xs text-neutral-500">{selected.fare.cabinType}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="card-header">
                <h3>👤 Traveller Details</h3>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="card-body">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="label">Full Name *</label>
                    <input {...register("name", { required: true })} className="input" placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Email Address *</label>
                    <input type="email" {...register("email", { required: true })} className="input" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Phone Number *</label>
                    <input {...register("phone", { required: true })} className="input" placeholder="+91 9876543210" required />
                  </div>
                  <div className="form-group">
                    <label className="label">Date of Birth</label>
                    <input type="date" {...register("dob")} className="input" />
                  </div>
                  <div className="form-group">
                    <label className="label">Gender</label>
                    <select {...register("gender")} className="select">
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="label">Passport (Optional)</label>
                    <input {...register("passport")} className="input" placeholder="AB1234567" />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg">
                    {loading ? "Processing..." : "✓ Confirm Booking"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}