import React from "react";
import { FaHome, FaInfoCircle, FaUserAlt, FaProjectDiagram } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav class="fixed top-0 w-full flex justify-between items-center px-10 py-4 z-50 bg-gray-900/80 backdrop-blur-sm shadow-lg">
  <div class="text-white font-extrabold text-2xl">
    Natnael <span class="text-blue-500">S.</span>
  </div>

  <div class="flex items-center space-x-6">
    <FaHome class="text-white text-2xl hover:text-blue-400 transition" />
    <FaInfoCircle class="text-white text-2xl hover:text-purple-400 transition" />
    <FaProjectDiagram class="text-white text-2xl hover:text-blue-500 transition" />
    <FaUserAlt class="text-white text-2xl hover:text-purple-500 transition" />
    
    <button class="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-purple-500 hover:to-blue-500 transition">
      Resume
    </button>
  </div>
</nav>

  );
};

export default Navbar;
