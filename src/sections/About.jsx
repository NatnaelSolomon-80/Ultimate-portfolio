import React from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaFacebook } from "react-icons/fa";
import profileImg from "../assets/profile.jpg"; // your profile image path

export default function About() {
  return (
    <section className="relative flex items-center min-h-screen overflow-hidden bg-gray-900 px-6 lg:px-20">

      {/* Floating Bubbles */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-300 rounded-full animate-bounce-slow opacity-40"></div>
      <div className="absolute bottom-16 right-10 w-32 h-32 bg-pink-300 rounded-full animate-bounce-slower opacity-30"></div>
      <div className="absolute top-1/3 left-20 w-12 h-12 bg-yellow-300 rounded-full animate-bounce-slowest opacity-50"></div>
      <div className="absolute bottom-10 left-1/4 w-24 h-24 bg-purple-400 rounded-full animate-bounce-slower opacity-20"></div>
      <div className="absolute top-2/3 right-1/3 w-16 h-16 bg-green-300 rounded-full animate-bounce-slow opacity-35"></div>

      {/* Social Media Icons - Left */}
      <div className="hidden md:flex flex-col items-center justify-center absolute left-10 top-1/2 transform -translate-y-1/2 space-y-6 z-10">
        <a href="#" className="text-white text-2xl hover:text-blue-400 transition"><FaLinkedin /></a>
        <a href="#" className="text-white text-2xl hover:text-gray-400 transition"><FaGithub /></a>
        <a href="#" className="text-white text-2xl hover:text-blue-300 transition"><FaTwitter /></a>
        <a href="#" className="text-white text-2xl hover:text-purple-400 transition"><FaFacebook /></a>

        <div className="mt-6 w-1 h-32 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 rounded-full shadow-lg glow-line"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center lg:items-start gap-12">

        {/* Text Section */}
        <div className="flex-1 text-left">
          <h2 className="text-gray-300 italic text-lg mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full mb-6"></div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
            I'm Natnael
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
            I'm a passionate web developer from Ethiopia, specializing in creating modern, responsive web experiences.
            <br />
            With expertise in React, Tailwind CSS, and JavaScript, I focus on writing clean, maintainable code.
            <br />
            I enjoy learning new technologies, solving challenging problems, and bringing innovative ideas to life online.
          </p>
          <a 
            href="/path-to-your-cv.pdf" 
            download
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-purple-500 hover:to-blue-500 transition"
          >
            Download My CV
          </a>
        </div>

        {/* Profile Image with Glowing Animated Border */}
        <div className="flex-1 flex justify-center lg:justify-end relative">
          {/* Glowing Spinning Border */}
          <div className="absolute w-72 h-72 lg:w-80 lg:h-80 rounded-full border-4 border-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-spin-slow glow-border"></div>
          {/* Actual Profile Image */}
          <img 
            src={profileImg} 
            alt="Natnael" 
            className="w-64 h-64 lg:w-72 lg:h-72 object-cover rounded-full shadow-2xl border-2 border-gray-900 relative z-10"
          />
        </div>

      </div>
    </section>
  );
}
