import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-[#0B0B0B] text-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Image Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-[#D4AF37] blur-3xl opacity-20 rounded-full"></div>

          <div className="relative bg-[#151515] border border-[#D4AF37]/30 rounded-3xl p-6">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e"
              alt="Salon Interior"
              className="rounded-2xl h-[450px] w-full object-cover"
            />
          </div>
        </div>


        {/* Content Section */}
        <div>
          <p className="text-[#D4AF37] uppercase tracking-[5px] text-sm mb-4">
            About Our Salon
          </p>

          <h2 className="text-5xl font-bold leading-tight">
            Where Beauty Meets
            <span className="text-[#D4AF37]"> Luxury</span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg leading-relaxed">
            At Luxe Beauty Studio, we believe every person deserves a
            personalized beauty experience. Our expert stylists combine
            creativity, modern techniques, and premium products to deliver
            exceptional results.
          </p>

          <p className="mt-4 text-gray-400 text-lg leading-relaxed">
            From elegant hairstyles to complete beauty transformations,
            our mission is to help you feel confident, stylish, and unique
            for every occasion.
          </p>


          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 mt-8">

            <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                10+
              </h3>
              <p className="text-gray-400 text-sm">
                Years Experience
              </p>
            </div>

            <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                5K+
              </h3>
              <p className="text-gray-400 text-sm">
                Happy Clients
              </p>
            </div>

            <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-xl p-4 text-center">
              <h3 className="text-3xl font-bold text-[#D4AF37]">
                20+
              </h3>
              <p className="text-gray-400 text-sm">
                Experts
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;