import React from "react";
import heroImage from "./assets/hero_bg1.jpg";
import bgImage from "./assets/backg4.jpeg"; // ✅ added background image
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      className="relative bg-cover bg-center text-white flex flex-col md:flex-row items-center justify-between h-screen px-10 md:px-20"
      style={{ backgroundImage: `url(${bgImage})` }} // set background image
    >
      {/* Dark overlay to make text readable */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* LEFT SIDE: TEXT */}
      <div className="relative flex-1 md:pr-10 text-center md:text-left z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="text-[#FF5A09]">Welcome to</span>{" "}
          <span className="text-white">GymHub</span>
        </h1>

        {/* 🔸 Typing Animation */}
        <TypeAnimation
          sequence={[
            "Always Train Hard",
            1500,
            "Always Stay Fit",
            1500,
            "Always Eat Healthy",
            1500,
            "Transform Yourself",
            1500,
          ]}
          speed={50}
          repeat={Infinity}
          className="block text-[#FF5A09] text-3xl font-semibold mb-8"
        />

        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-md">
          Join a community that moves together — transform your body and mind
          with expert trainers and modern fitness programs.
        </p>

        <a
          href="#"
          className="bg-[#FF5A09] hover:bg-[#F3843E] text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[0_0_15px_#FF5A09]"
        >
          Join Today
        </a>
      </div>

      {/* RIGHT SIDE: IMAGE */}
      <div className="relative flex-1 flex justify-center mt-10 md:mt-0 z-10">
        <img
          src={heroImage}
          alt="Gym training"
          className="w-[90%] md:w-[80%] rounded-2xl border-4 border-[#FF5A09] shadow-[0_0_25px_#FF5A09] hover:scale-105 transition-transform duration-500"
        />
      </div>
    </section>
  );
}

export default Hero;
