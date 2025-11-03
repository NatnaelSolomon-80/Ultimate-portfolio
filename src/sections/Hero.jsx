import React from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

export default function Hero() {
  const hour = new Date().getHours();
  let greeting = "Hello";
  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18) greeting = "Good Afternoon";
  else greeting = "Good Evening";

  return (
    <section id="home" className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div className="smooth-appear">
          <p className="text-indigo-300 font-medium mb-3">{greeting}, I'm</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Natnael <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-400">Solomon</span>
          </h1>

          <p className="mt-6 text-lg text-neutral-300 max-w-2xl">
            I build modern, responsive web applications with React and Tailwind. I care about delightful UX, performance, and clean code.
            Let's build something great together.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow"
            >
              Contact Me
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-neutral-700 text-neutral-200 hover:bg-neutral-800 transition"
            >
              Know Me Better
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a href="#" aria-label="LinkedIn" className="text-indigo-300 hover:text-indigo-400">
              <FaLinkedin size={20} />
            </a>
            <a href="#" aria-label="GitHub" className="text-neutral-300 hover:text-neutral-100">
              <FaGithub size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="text-sky-300 hover:text-sky-400">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>

        {/* Right: Visual card */}
        <div className="smooth-appear">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="border-gradient rounded-full p-1 inline-block">
              <div className="bg-neutral-900 rounded-full p-6 flex items-center justify-center glow">
                {/* Replace /path/to/profile.jpg with your actual image path */}
                <img src="/path-to-your-profile.jpg" alt="profile" className="w-40 h-40 object-cover rounded-full shadow-xl" />
              </div>
            </div>

            <div className="mt-6 bg-neutral-900/60 border border-neutral-800 rounded-xl p-4">
              <h4 className="font-semibold text-white">Frontend Developer</h4>
              <p className="text-sm text-neutral-400 mt-1">React · Tailwind · JavaScript</p>
              <div className="mt-3 flex items-center justify-between text-sm text-neutral-400">
                <span>Available for freelance</span>
                <span className="text-indigo-300 font-medium">Open</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}