"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "“You walk around and see all of these things telling that story—it’s just joy.”",
    name: "Buddy Williams",
    role: "Owner",
  },
  {
    text: "“It brings me confidence to know SIGNTRAFFIC is there to help no matter what the need is.”",
    name: "Judy Flynn",
    role: "Founder",
  },
  {
    text: "“Once we started working with SIGNTRAFFIC, the possibilities were endless.”",
    name: "Glenn",
    role: "President",
  },
];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="mt-20">
      <div className="flex flex-col lg:flex-row gap-10 items-center justify-between">

        {/* LEFT SIDE - HEADING + TESTIMONIAL CARD */}
        <div className="w-full lg:w-1/2">

          {/* Heading */}
          <h3 className="text-3xl font-bold text-ink mb-6">
            Together, Anything Is Possible
          </h3>

          {/* Testimonial Card (Carousel) */}
          <div className="w-full max-w-[600px] h-[500px] bg-canvas shadow-lg rounded-2xl p-8 flex flex-col justify-between transition-all">

            <div>
              <p className="text-xl text-ink leading-relaxed">
                {testimonials[index].text}
              </p>
            </div>

            <div className="mt-6">
              <p className="font-semibold text-ink">
                {testimonials[index].name}
              </p>
              <p className="text-mute text-sm">
                {testimonials[index].role}
              </p>
            </div>

            {/* Controls */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={prev}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Prev
              </button>

              <button
                onClick={next}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Next
              </button>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - BUTTON + VIDEO CARD */}
        <div className="w-full lg:w-1/2 flex flex-col items-end">

          {/* Button */}
          <button className="bg-ink text-white px-6 py-3 rounded-lg font-medium hover:opacity-80 transition mb-6">
            Read More Stories
          </button>

          {/* Video Card */}
          <div className="w-full max-w-[600px] h-[500px] bg-black rounded-2xl overflow-hidden shadow-lg">
            <video
              className="w-full h-full object-cover"
              controls
              src="/sample-video.mp4"
            />
          </div>

        </div>
      </div>
    </section>
  );
}