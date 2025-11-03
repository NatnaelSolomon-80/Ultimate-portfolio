import React from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaFacebook } from "react-icons/fa";

export default function Hero() {
  // Dynamic greeting
  const hour = new Date().getHours();
  let greeting = "Hello";
  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <section className="relative flex items-center min-h-screen overflow-hidden bg-gray-900 px-6 lg:px-20">

      {/* Floating Bubbles */}
      <div className="absolute top-10 left-5 w-20 h-20 bg-blue-500 rounded-full animate-bounce-slow opacity-20"></div>
      <div className="absolute bottom-16 right-10 w-32 h-32 bg-purple-500 rounded-full animate-bounce-slower opacity-20"></div>
      <div className="absolute top-1/3 left-20 w-12 h-12 bg-pink-500 rounded-full animate-bounce-slowest opacity-30"></div>
      <div className="absolute bottom-10 left-1/4 w-24 h-24 bg-indigo-500 rounded-full animate-bounce-slower opacity-15"></div>
      <div className="absolute top-2/3 right-1/3 w-16 h-16 bg-teal-400 rounded-full animate-bounce-slow opacity-25"></div>

      {/* Social Media Icons - Left */}
      <div className="hidden md:flex flex-col items-center justify-center absolute left-10 top-1/2 transform -translate-y-1/2 space-y-6 z-10">
        <a href="#" className="text-white text-2xl hover:text-blue-400 transition"><FaLinkedin /></a>
        <a href="#" className="text-white text-2xl hover:text-gray-400 transition"><FaGithub /></a>
        <a href="#" className="text-white text-2xl hover:text-blue-300 transition"><FaTwitter /></a>
        <a href="#" className="text-white text-2xl hover:text-purple-400 transition"><FaFacebook /></a>

        {/* Glowing Line */}
        <div className="mt-6 w-1 h-32 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 rounded-full shadow-lg glow-line"></div>
      </div>

      {/* Hero Text */}
      <div className="relative z-10 flex-1 px-10 lg:px-20">
        {/* Greeting */}
        <h2 className="text-gray-200 italic font-light text-lg mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          {greeting},
        </h2>

        {/* Name */}
        <h1 className="text-white font-extrabold text-5xl lg:text-6xl mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
          I'm Natnael
        </h1>

        {/* Subtitle */}
        <h3 className="text-gray-400 text-2xl font-medium mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
          Web Developer from <span className="text-blue-500">Ethiopia</span>
        </h3>

        {/* Description */}
        <p className="text-gray-300 mb-6 leading-relaxed max-w-3xl">
          Passionate about crafting modern web experiences.<br />
          I specialize in React, Tailwind, and responsive designs.<br />
          Dedicated to writing clean, maintainable code.<br />
          Always learning new technologies to grow.
        </p>

        {/* Buttons */}
        <div className="flex space-x-6">
          {/* Primary Button */}
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-purple-500 hover:to-blue-500 transition">
            Contact Me
          </button>

          {/* Secondary Button */}
          <button className="px-6 py-3 bg-transparent border border-gray-300 text-gray-300 font-bold rounded-full shadow-lg hover:bg-gray-800 hover:border-gray-400 hover:text-white transition">
            Know Me Better
          </button>
        </div>
      </div>
    </section>
  );
}
