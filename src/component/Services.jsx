import React from "react";

const services = [
  {
    title: "Hair Styling",
    description:
      "Modern haircuts, coloring, and styling tailored to your personality.",
    icon: "💇",
  },
  {
    title: "Facial Care",
    description:
      "Refreshing facial treatments using premium skincare products.",
    icon: "✨",
  },
  {
    title: "Bridal Makeup",
    description:
      "Professional bridal makeup for weddings and special occasions.",
    icon: "👰",
  },
  {
    title: "Spa & Massage",
    description: "Relaxing spa therapies that refresh your body and mind.",
    icon: "🌸",
  },
  {
    title: "Nail Art",
    description: "Creative nail designs with long-lasting premium finishes.",
    icon: "💅",
  },
  {
    title: "Beard Grooming",
    description: "Professional beard trimming and grooming for a sharp look.",
    icon: "🧔",
  },
];

const Services = () => {
  return (
    <section className="min-h-screen bg-[#0B0B0B] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase tracking-[5px] text-sm mb-3">
            Our Services
          </p>

          <h2 className="text-5xl font-bold">
            Premium Beauty
            <span className="text-[#D4AF37]"> Services</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-lg">
            Discover our range of luxury salon services designed to enhance your
            beauty, confidence, and style.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#151515] border border-[#D4AF37]/20 rounded-2xl p-8 hover:border-[#D4AF37] hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl mb-5">{service.icon}</div>

              <h3 className="text-2xl font-semibold mb-4 text-[#D4AF37]">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

              <button className="mt-6 text-[#D4AF37] font-semibold hover:underline">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
