import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50 shadow-sm">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">✈️</span>
            <h1 className="text-xl font-bold text-primary">SkyWings</h1>
          </div>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#" className="text-neutral-600 hover:text-primary">Home</a>
            <a href="/search" className="text-neutral-600 hover:text-primary">Search</a>
            <a href="#" className="text-neutral-600 hover:text-primary">About</a>
            <a href="#" className="text-neutral-600 hover:text-primary">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-900 text-white py-20">
        <div className="container text-center">
          <h1 className="text-5xl font-bold mb-4 text-white">Find Your Perfect Flight</h1>
          <p className="text-xl opacity-90 mb-8">Search, compare, and book flights with ease</p>
          <Link href="/search" className="btn btn-secondary btn-lg">
            🔍 Search Flights Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="container">
          <h2 className="text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-3">⚡</div>
                <h3>Fast & Easy</h3>
                <p className="text-neutral-600 text-sm">Book your flight in just a few clicks</p>
              </div>
            </div>
            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-3">💰</div>
                <h3>Best Prices</h3>
                <p className="text-neutral-600 text-sm">Compare prices from all airlines</p>
              </div>
            </div>
            <div className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-3">🛡️</div>
                <h3>Secure</h3>
                <p className="text-neutral-600 text-sm">Safe and secure booking process</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-8 mt-16">
        <div className="container text-center text-sm text-neutral-400">
          <p>&copy; 2026 SkyWings Airlines. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}