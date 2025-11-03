import React from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaFacebook } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative py-10 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-[#0d0d0d] via-[#111] to-[#1a1a1a] text-gray-300 overflow-hidden">
      {/* Soft glowing accent line */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"></div>

      {/* Glowing background accents */}
      <div className="absolute bottom-[-50px] left-[-60px] w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>

      {/* Social Media Icons */}
      <div className="flex space-x-8 mb-5 z-10">
        <a href="#" className="text-gray-400 text-2xl hover:text-blue-400 transition" aria-label="Linkedin">
          <FaLinkedin />
        </a>
        <a href="#" className="text-gray-400 text-2xl hover:text-gray-300 transition" aria-label="Github">
          <FaGithub />
        </a>
        <a href="#" className="text-gray-400 text-2xl hover:text-blue-300 transition" aria-label="Twitter">
          <FaTwitter />
        </a>
        <a href="#" className="text-gray-400 text-2xl hover:text-pink-400 transition" aria-label="Facebook">
          <FaFacebook />
        </a>
      </div>

      {/* Copyright Text */}
      <p className="text-center text-gray-400 text-sm z-10">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-blue-400">Natnael Solomon</span> | All Rights Reserved.
      </p>

      {/* Credits */}
      <p className="mt-2 text-xs text-gray-500 z-10">
        Built with <span className="animate-pulse text-pink-500">&#10084;</span> using React & Tailwind CSS
      </p>
    </footer>
  );
}

export default Footer;
