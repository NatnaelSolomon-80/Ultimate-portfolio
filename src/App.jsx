import React from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import Skills from "./sections/Skills";
import Experience from "./sections/Experiance";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0d0d0d] to-[#1a1a1a] text-white">
      {/* Soft glowing background blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-blue-500/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-72 h-72 bg-purple-500/30 rounded-full blur-3xl"></div>

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills/>
      <Experience/>
      <Contact />
      <Footer />


    </div>
  );
};

export default App;
