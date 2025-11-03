import React from "react";
import './index.css';
import Navbar from "./components/Navbar";
import Hero from './sections/Hero';
import About from "./sections/About";

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#f2f6f9] overflow-hidden">
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-30"></div>

     <Navbar/>
      <Hero/>
      <About/>
    </div>
  );
};

export default App;
