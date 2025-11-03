import React from "react";
import { FaHome, FaInfoCircle, FaProjectDiagram, FaUserAlt } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between backdrop-blur-md bg-neutral-900/60 border border-neutral-800/40 rounded-b-xl shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="text-2xl font-extrabold tracking-tight">
            Natnael <span className="text-indigo-400">S.</span>
          </div>
          <span className="hidden sm:inline text-sm text-neutral-400">Web Developer</span>
        </div>

        <div className="hidden md:flex items-center space-x-5">
          <a href="#home" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <FaHome /> <span className="hidden lg:inline">Home</span>
          </a>
          <a href="#about" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <FaInfoCircle /> <span className="hidden lg:inline">About</span>
          </a>
          <a href="#projects" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <FaProjectDiagram /> <span className="hidden lg:inline">Projects</span>
          </a>
          <a href="#skills" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <span className="hidden lg:inline">Skills</span>
          </a>
          <a href="#experience" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <span className="hidden lg:inline">Experience</span>
          </a>
          <a href="#contact" className="text-neutral-200 hover:text-indigo-300 flex items-center gap-2">
            <FaUserAlt /> <span className="hidden lg:inline">Contact</span>
          </a>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="/path-to-your-cv.pdf"
            download
            className="hidden sm:inline px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full font-semibold shadow glow hover:from-purple-500 hover:to-indigo-500 transition"
          >
            Resume
          </a>

          <button
            aria-label="Open menu"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md bg-neutral-800/60 hover:bg-neutral-800/80"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;