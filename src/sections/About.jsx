import React from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaFacebook } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="smooth-appear">
          <h2 className="text-sm text-indigo-300 font-medium mb-2">About Me</h2>
          <h3 className="text-3xl font-extrabold text-white mb-4">I craft reliable and beautiful interfaces</h3>
          <p className="text-neutral-300 leading-relaxed max-w-xl">
            I’m a web developer from Ethiopia with a passion for building accessible, performant and maintainable web applications.
            I enjoy working with React, TailwindCSS, and modern JavaScript to create delightful user experiences. I value collaboration, continuous learning, and writing clean code.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="/path-to-your-cv.pdf"
              download
              className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow"
            >
              Download CV
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-full border border-neutral-700 text-neutral-200 hover:bg-neutral-800 transition"
            >
              Hire Me
            </a>
          </div>

          <div className="mt-6 flex items-center gap-5 text-neutral-300">
            <a href="#" aria-label="LinkedIn" className="hover:text-indigo-300"><FaLinkedin /></a>
            <a href="#" aria-label="GitHub" className="hover:text-neutral-200"><FaGithub /></a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-300"><FaTwitter /></a>
            <a href="#" aria-label="Facebook" className="hover:text-purple-300"><FaFacebook /></a>
          </div>
        </div>

        {/* Visual */}
        <div className="smooth-appear flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500 to-pink-500 opacity-10 blur-lg"></div>

            <div className="relative bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-md">
              <div className="flex items-center gap-4">
                <div className="border-gradient p-1 rounded-full">
                  <img
                    src="/path-to-your-profile.jpg"
                    alt="Natnael"
                    className="w-20 h-20 object-cover rounded-full"
                  />
                </div>
                <div>
                  <div className="text-lg font-semibold">Natnael Solomon</div>
                  <div className="text-sm text-neutral-400">Frontend Developer</div>
                </div>
              </div>

              <p className="mt-4 text-neutral-300 text-sm">
                I build responsive applications with a focus on accessibility and performance. When I'm not coding, I enjoy learning new libraries and contributing to projects that help others.
              </p>

              <div className="mt-4 flex gap-3">
                <span className="text-xs text-neutral-400">Skills:</span>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs bg-neutral-800 rounded">React</span>
                  <span className="px-2 py-1 text-xs bg-neutral-800 rounded">Tailwind</span>
                  <span className="px-2 py-1 text-xs bg-neutral-800 rounded">JavaScript</span>
                  <span className="px-2 py-1 text-xs bg-neutral-800 rounded">Accessibility</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </section>
  );
}