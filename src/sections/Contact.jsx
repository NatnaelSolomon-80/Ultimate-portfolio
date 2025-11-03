import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaPaintBrush,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGithub,
  FaGitAlt,
  FaFigma,
  FaTools,
  FaLanguage,
} from "react-icons/fa";
import {
  SiTailwindcss, SiTypescript, SiJest, SiVite, SiAdobexd, SiRedux, SiStorybook, SiEslint, SiPrettier, SiFramer
} from "react-icons/si";

// Skill/Tool Data
const skillsData = [
  {
    category: "Frontend",
    icon: <FaReact className="text-blue-400 text-xl" />,
    skills: [
      { name: "React", level: 95, tag: "Pro", icon: <FaReact className="text-blue-400 transition group-hover:animate-spin" /> },
      { name: "React Query", level: 78, tag: "Used", icon: <FaReact className="text-purple-400" /> },
      { name: "Next.js", level: 70, tag: "Learning", icon: <FaReact className="text-gray-400" /> },
      { name: "Tailwind CSS", level: 92, tag: "Pro", icon: <SiTailwindcss className="text-teal-400 transition group-hover:scale-125" /> },
      { name: "CSS Animations", level: 85, icon: <FaPaintBrush className="text-pink-400 transition group-hover:animate-bounce" /> },
    ],
  },
  {
    category: "JavaScript & Languages",
    icon: <FaJsSquare className="text-yellow-400 text-xl" />,
    skills: [
      { name: "JavaScript (ES6+)", level: 95, tag: "Pro", icon: <FaJsSquare className="text-yellow-400 transition group-hover:text-yellow-200 group-hover:scale-125" /> },
      { name: "TypeScript", level: 75, tag: "Growing", icon: <SiTypescript className="text-blue-300 transition group-hover:rotate-12" /> },
      { name: "HTML5", level: 98, tag: "Pro", icon: <FaHtml5 className="text-orange-400 transition group-hover:text-white" /> },
      { name: "Node.js", level: 72, tag: "Used", icon: <FaNodeJs className="text-green-400 transition group-hover:scale-110" /> },
    ],
  },
  {
    category: "Tools & Practices",
    icon: <FaTools className="text-neutral-300 text-xl" />,
    skills: [
      { name: "Vite", level: 90, icon: <SiVite className="text-purple-400 transition group-hover:rotate-12" /> },
      { name: "Git & GitHub", level: 92, tag: "Pro", icon: <FaGithub className="text-gray-400 transition group-hover:text-green-400" /> },
      { name: "Testing (Jest/RTL)", level: 65, tag: "Learning", icon: <SiJest className="text-red-400 transition group-hover:scale-125" /> },
      { name: "CI/CD", level: 60, icon: <FaGitAlt className="text-orange-400 transition group-hover:scale-110" /> },
    ],
  },
];

const languages = [
  { name: "English", level: "Professional", icon: <FaLanguage className="text-blue-300 transition group-hover:text-white group-hover:scale-125" /> },
  { name: "Amharic", level: "Native", icon: <FaLanguage className="text-green-400 transition group-hover:scale-110" /> },
  { name: "French", level: "Intermediate", icon: <FaLanguage className="text-pink-400 transition group-hover:scale-110" /> },
];

const tools = [
  { name: "ESLint", icon: <SiEslint className="text-purple-400 transition group-hover:animate-spin" /> },
  { name: "Prettier", icon: <SiPrettier className="text-pink-400 transition group-hover:animate-bounce" /> },
  { name: "Storybook", icon: <SiStorybook className="text-fuchsia-400 transition group-hover:scale-110" /> },
  { name: "React Router", icon: <FaReact className="text-blue-400 transition group-hover:rotate-12" /> },
  { name: "Redux (basic)", icon: <SiRedux className="text-purple-300 transition group-hover:scale-125" /> },
  { name: "React Query", icon: <FaReact className="text-teal-400 transition group-hover:scale-125" /> },
  { name: "Framer Motion", icon: <SiFramer className="text-pink-500 transition group-hover:animate-spin" /> },
];

// Individual skill bar, supports amazing effects!
function SkillBar({ name, level = 0, tag, icon }) {
  return (
    <div className="mt-4" aria-hidden={false}>
      <div className="flex justify-between items-center">
        <div className="flex gap-2 items-center">
          {icon}
          <span className="text-sm font-medium text-neutral-200">{name}</span>
        </div>
        <div className="flex items-center gap-3">
          {tag ? (
            <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 font-semibold border border-neutral-700 shadow group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-blue-400 transition duration-300">
              {tag}
            </span>
          ) : null}
          <span className="text-xs text-neutral-400 font-bold">{level}%</span>
        </div>
      </div>
      <div className="w-full h-2 rounded-full bg-neutral-800 mt-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-400 to-pink-500 transition-all duration-1000 group-hover:from-pink-400 group-hover:via-indigo-400 group-hover:to-blue-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
      <div className="mb-8 text-center">
        <h2 className="text-xs uppercase tracking-wider text-indigo-300 font-bold mb-2">Skills Overview</h2>
        <h3 className="text-3xl font-extrabold text-white mb-4">Skills, Tools & Technologies</h3>
        {/* Short and scannable summary with highlighted tech keywords */}
        <div className="mt-2 max-w-xl mx-auto space-y-2 text-neutral-400 text-md">
          <div>
            <span className="font-semibold text-indigo-300">Modern UI</span> &nbsp;|&nbsp;
            <span className="font-semibold text-blue-300">Performance</span> &nbsp;|&nbsp;
            <span className="font-semibold text-teal-400">Accessibility</span>
          </div>
          <div>
            Constantly learning&nbsp;
            <span className="font-semibold text-purple-300">new tech</span>, 
            <span className="font-semibold text-yellow-300">shipping code</span>, 
            and pushing <span className="text-pink-400 font-semibold">quality</span>.
          </div>
          <div>
            Strong believer in&nbsp;
            <span className="font-semibold text-blue-400">teamwork</span> & collaborative workflows.
          </div>
        </div>
      </div>

      {/* SKILLS GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-12">
        {skillsData.map((block) => (
          <div
            key={block.category}
            className="bg-neutral-900 border border-neutral-800 rounded-2xl p-7 pb-6 shadow-md transition-all duration-300
            group hover:scale-105 hover:bg-gradient-to-br hover:from-indigo-900/40 hover:via-neutral-900 hover:to-purple-900
            hover:border-indigo-400 hover:shadow-indigo-900/80"
          >
            <div className="flex items-center mb-5 gap-2">
              {block.icon}
              <h4 className="text-md text-indigo-300 font-semibold">{block.category}</h4>
            </div>
            <div>
              {block.skills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* LANGUAGES & TOOLS */}
      <div className="mt-16 grid md:grid-cols-2 gap-8">
        {/* Languages */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 group hover:scale-105 duration-300 hover:border-indigo-500 hover:bg-gradient-to-br hover:from-indigo-900/40 hover:to-blue-900/50 hover:shadow-lg">
          <h4 className="text-indigo-300 font-semibold mb-3 flex items-center gap-2">
            <FaLanguage className="text-indigo-400" /> Languages
          </h4>
          <div className="flex flex-wrap gap-4 mt-2">
            {languages.map((l) => (
              <span
                key={l.name}
                className="flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-900 text-indigo-200 font-medium text-sm shadow-md cursor-default
                  hover:bg-indigo-400 hover:text-white transition duration-200 group-hover:scale-110"
              >
                {l.icon}
                {l.name}
                <span className="ml-2 text-xs bg-neutral-800 px-2 py-0.5 rounded-full">{l.level}</span>
              </span>
            ))}
          </div>
        </div>
        {/* Tools & Libraries */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 group hover:scale-105 duration-300 hover:border-pink-400 hover:bg-gradient-to-br hover:from-pink-900/40 hover:to-purple-900/70 hover:shadow-lg">
          <h4 className="text-indigo-300 font-semibold mb-3 flex items-center gap-2">
            <FaTools className="text-indigo-400" /> Tools & Libraries
          </h4>
          <div className="flex flex-wrap gap-3 mt-2">
            {tools.map((t) => (
              <span
                key={t.name}
                className="flex items-center gap-1 px-4 py-1 rounded-full bg-purple-900 text-purple-200 font-medium text-xs shadow-md cursor-pointer
                  hover:bg-pink-700 hover:text-white transition duration-200 group-hover:scale-110"
              >
                {t.icon}
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Other Strengths */}
      <div className="mt-12">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 max-w-3xl mx-auto group hover:scale-105 duration-300 hover:border-pink-500 hover:bg-gradient-to-br hover:from-pink-900/40 hover:to-indigo-900/50 hover:shadow-lg">
          <h4 className="text-indigo-300 font-semibold mb-3 flex items-center gap-2">
            <FaPaintBrush className="text-pink-400" /> Other Strengths
          </h4>
          <ul className="mt-3 text-neutral-300 space-y-2 text-md">
            <li className="hover:text-indigo-400 transition">
              Accessible UX & semantic HTML
            </li>
            <li className="hover:text-indigo-400 transition">
              Performance optimization & bundle analysis
            </li>
            <li className="hover:text-indigo-400 transition">
              Component-driven design & design tokens
            </li>
            <li className="hover:text-indigo-400 transition">
              Rapid prototyping and iteration
            </li>
            <li className="hover:text-indigo-400 transition">
              Collaboration, code reviews, and remote scrum/agile
            </li>
          </ul>
        </div>
      </div>

      
    </section>
  );
}