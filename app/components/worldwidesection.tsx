"use client";

import { useState } from "react";

export default function Worldwidesection() {
  const [zip, setZip] = useState("");

  return (
    <section className="relative w-full h-[500px] md:h-[600px] ">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/statement-bg.jpg')", // replace with your image path
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-16">
        
        {/* Left Card */}
        <div className="bg-canvas/95 backdrop-blur-md p-6 md:p-10 rounded-2xl shadow-xl max-w-md w-full">
          
          <h2 className="text-2xl md:text-3xl font-bold text-ink">
            Ready to Make Your Statement?
          </h2>

          <p className="text-mute mt-3 text-sm md:text-base">
            Find the FASTSIGNS location ready to bring your vision to life.
          </p>

          {/* Input + Button */}
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Enter ZIP code"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full px-4 py-3 border border-hairline rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
              Search
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}