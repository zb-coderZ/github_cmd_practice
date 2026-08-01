import React from "react";

const Home = () => {
  return (
    <section className="min-h-screen bg-[#0B0B0B] text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <p className="text-[#D4AF37] uppercase tracking-[5px] text-sm mb-4">
            Luxury Beauty Studio
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Elevate Your
            <span className="text-[#D4AF37]"> Beauty </span>
            Experience at High Level Salon
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-lg">
            Experience premium hair styling, skincare, and beauty treatments
            designed by professional artists who bring your vision to life.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#D4AF37] text-black px-8 py-3 rounded-full font-semibold hover:bg-[#B8962E] transition">
              Book Appointment
            </button>

            <button className="border border-[#D4AF37] text-[#D4AF37] px-8 py-3 rounded-full hover:bg-[#D4AF37] hover:text-black transition">
              Explore Services
            </button>
          </div>
        </div>

        {/* Right Image Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#D4AF37] blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-[#151515] border border-[#D4AF37]/30 rounded-3xl p-6">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035"
              alt="Salon"
              className="rounded-2xl h-[450px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
