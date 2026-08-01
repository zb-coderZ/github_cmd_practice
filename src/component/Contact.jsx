import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-[#0B0B0B] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] uppercase tracking-[5px] text-sm mb-3">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold">
            Book Your Appointment
            <span className="text-[#D4AF37]"> Today</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-lg">
            We'd love to hear from you. Get in touch to book an appointment,
            ask a question, or learn more about our premium salon services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-3xl p-8">
            <h3 className="text-3xl font-semibold text-[#D4AF37] mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold">📍 Address</h4>
                <p className="text-gray-400">
                  123 Luxury Street, Downtown City
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold">📞 Phone</h4>
                <p className="text-gray-400">
                  +92 300 1234567
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold">📧 Email</h4>
                <p className="text-gray-400">
                  hello@luxesalon.com
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold">🕒 Working Hours</h4>
                <p className="text-gray-400">
                  Monday - Saturday<br />
                  10:00 AM - 9:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#151515] border border-[#D4AF37]/20 rounded-3xl p-8">
            <h3 className="text-3xl font-semibold text-[#D4AF37] mb-8">
              Send a Message
            </h3>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-[#0B0B0B] border border-gray-700 focus:border-[#D4AF37] outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-[#0B0B0B] border border-gray-700 focus:border-[#D4AF37] outline-none"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl bg-[#0B0B0B] border border-gray-700 focus:border-[#D4AF37] outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-[#0B0B0B] border border-gray-700 focus:border-[#D4AF37] outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-semibold hover:bg-[#B8962E] transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;