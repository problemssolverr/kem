import React from "react";
import { ReactTyped } from "react-typed";

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden font-sans">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="kex.mp4" // replace with your own video URL
        autoPlay
        loop
        muted
        playsInline
      ></video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-white max-w-2xl px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-wide">
          Kingdom Expansion Movement
        </h1>

        <ReactTyped
          strings={[
            "A place to grow in faith and community.",
            "Join us in prayer and worship.",
            "Together, we support and uplift one another.",
          ]}
          typeSpeed={50}
          backSpeed={30}
          loop
          className="text-xl md:text-2xl font-medium text-gray-100"
        />

        <div className="mt-8 flex justify-center space-x-4">
          {/* WhatsApp Group Link */}
          <a
            href="https://chat.whatsapp.com/EhRqoBjUjO5FTiD4xc1iaV?mode=r_t"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg"
          >
            Join Our Community
          </a>
        </div>
      </div>
    </section>
  );
}
