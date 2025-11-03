import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaAccessibleIcon,
  FaTerminal,
  FaBolt,
} from "react-icons/fa";
import { SiTailwindcss, SiStorybook, SiVite, SiStripe } from "react-icons/si";

/**
 * Projects section
 * - Tech tags now show icons instead of plain text!
 * - Cards include image, tech icons, description, and action links
 * - Gradient divider and fade-in slide-up animations
 */

const tagIcons = {
  React: <FaReact className="text-blue-400" title="React" />,
  Vite: <SiVite className="text-purple-400" title="Vite" />,
  Stripe: <SiStripe className="text-indigo-400" title="Stripe" />,
  "Node.js": <FaNodeJs className="text-green-400" title="Node.js" />,
  Tailwind: <SiTailwindcss className="text-teal-400" title="Tailwind CSS" />,
  Storybook: <SiStorybook className="text-pink-400" title="Storybook" />,
  Accessibility: <FaAccessibleIcon className="text-orange-400" title="Accessibility" />,
  CLI: <FaTerminal className="text-neutral-400" title="CLI" />,
  WebSockets: <FaBolt className="text-yellow-400" title="WebSockets" />,
};

const projects = [
  {
    title: "Realtime Chat App",
    description:
      "A lightweight realtime chat app using WebSockets and a minimal server. Focused on low-latency messaging and offline resilience.",
    image: "/projects/chat-app.png",
    tags: ["React", "WebSockets", "Node.js"],
    live: "#",
    repo: "#",
  },
  {
    title: "Design System",
    description:
      "A reusable component library and token system built with Tailwind and Storybook to speed up UI development across products.",
    image: "/projects/design-system.png",
    tags: ["Tailwind", "Storybook", "Accessibility"],
    live: "#",
    repo: "#",
  },
  {
    title: "E‑commerce Mini",
    description:
      "Small e-commerce demo with product browsing, cart persistence and checkout flow — optimized for performance and mobile UX.",
    image: "/projects/ecommerce.png",
    tags: ["React", "Vite", "Stripe"],
    live: "#",
    repo: "#",
  },
  {
    title: "Portfolio Generator",
    description:
      "CLI tool + web UI that creates a starter portfolio from presets. Helpful for bootstrapping personal sites with best practices.",
    image: "/projects/portfolio-gen.png",
    tags: ["Node.js", "CLI", "React"],
    live: "#",
    repo: "#",
  },
];

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-20 sm:py-28"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, type: "spring" }}
    >
      <div className="smooth-appear">
        {/* Heading */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-sm text-indigo-300 font-medium">Work</h2>
            <h3 className="text-3xl font-extrabold text-white">
              Selected Projects
            </h3>
            {/* Gradient Divider */}
            <div className="my-4 h-1 w-32 rounded-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400" />
          </div>
          <div className="text-sm text-neutral-400 hidden sm:block">
            A selection of thoughtful, well-executed projects.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <motion.article
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.12 }}
              whileHover={{ scale: 1.025 }}
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-48 flex-shrink-0">
                  <div
                    className="h-40 md:h-full bg-neutral-800 flex items-center justify-center"
                    style={{
                      backgroundImage: `url(${p.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                    aria-hidden
                  />
                </div>

                <div className="p-5 flex-1">
                  <h4 className="text-lg font-semibold text-white">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-neutral-400 text-sm">{p.description}</p>
                  {/* Tech icons */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) =>
                      tagIcons[t] ? (
                        <span
                          key={t}
                          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-800 shadow-sm"
                          title={t}
                        >
                          {tagIcons[t]}
                        </span>
                      ) : (
                        <span key={t} className="px-2 py-1 text-xs bg-neutral-800 rounded text-neutral-300">
                          {t}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <a
                      href={p.live}
                      className="text-sm px-3 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow hover:scale-105 hover:shadow-lg transition"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live
                    </a>
                    <a
                      href={p.repo}
                      className="text-sm px-3 py-2 rounded-full border border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:scale-105 transition"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
              {/* Animated Gradient Overlay on Hover */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-600/20 via-purple-600/10 to-pink-600/0 opacity-0 group-hover:opacity-35 transition duration-300"
              />
            </motion.article>
          ))}
        </div>

        <div className="mt-8 text-sm text-neutral-400">
          <p>
            Want more? I can add project detail pages with case studies, challenges, solutions, and links to live demos and full source. I can also include screenshots and animated GIFs for each project.
          </p>
        </div>
      </div>
    </motion.section>
  );
}