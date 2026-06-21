"use client";

import { useState } from "react";

export default function LocationFinder() {
  const [zip, setZip] = useState("");

  return (
    <section
      className="relative w-full min-h-[600px] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/fastsigns.jpg')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Card */}
      <div className="relative z-10 w-[700px] h-[500px] bg-canvas rounded-3xl shadow-2xl flex flex-col items-center justify-center px-12 gap-8">

        {/* Text */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-ink leading-tight mb-4">
            Ready to Make Your Statement?
          </h2>
          <p className="text-mute text-base md:text-lg leading-relaxed">
            Find the SIGNTRAFFIC location ready to bring your vision to life.
          </p>
        </div>

        {/* Connected input + button */}
        <div className="flex w-full max-w-md shadow-md rounded-full overflow-hidden border border-hairline focus-within:ring-2 focus-within:ring-red-400 transition">
          <input
            type="text"
            placeholder="Enter ZIP code"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            className="flex-1 px-6 py-4 text-sm text-ink outline-none bg-canvas placeholder-gray-400"
          />
          <button className="btn-primary text-white font-semibold text-sm px-6 py-4 whitespace-nowrap transition">
            Find Your SIGNTRAFFIC
          </button>
        </div>

      </div>
    </section>
  );
}
