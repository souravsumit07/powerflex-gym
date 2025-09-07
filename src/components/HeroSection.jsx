import React from "react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3ltJTIwdHJhaW5pbmd8ZW58MHx8MHx8fDA%3D&w=1000&q=80')",
      }}
    >
      <div className="container mx-auto px-6 text-center md:text-left">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            TRANSFORM YOUR <span className="text-orange-500">BODY.</span> TRANSFORM
            YOUR <span className="text-orange-500">LIFE.</span>
          </h1>
          <p className="text-gray-300 mt-6 text-lg">
            Join PowerFlex Gym today and start your journey to a healthier,
            stronger you with our state-of-the-art facilities and expert trainers.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition shadow-lg">
              Get Started Today
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
