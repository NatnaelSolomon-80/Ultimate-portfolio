import React from "react";

const experienceData = [
  {
    role: "Frontend Developer",
    company: "Acme Web Studio",
    companyUrl: "#",
    date: "2023 — Present",
    description:
      "Lead frontend development for client-facing applications using React and Tailwind. Improved performance, accessibility, and developer DX.",
    achievements: [
      "Reduced initial bundle size by 28% via code-splitting and lazy loading",
      "Introduced a small component library to speed up feature delivery",
      "Improved Lighthouse performance and accessibility scores for key projects",
    ],
    tech: ["React", "Tailwind", "Vite", "React Query", "Jest"],
  },
  {
    role: "Junior Web Developer",
    company: "Local Agency",
    companyUrl: "#",
    date: "2021 — 2023",
    description:
      "Built interactive UI components, collaborated with designers, and shipped responsive websites for local businesses.",
    achievements: [
      "Delivered 6+ client projects on time, including e-commerce and marketing sites",
      "Improved cross-browser compatibility and mobile UX",
    ],
    tech: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    role: "Open Source Contributor",
    company: "Various",
    companyUrl: "#",
    date: "2020 — Present",
    description:
      "Contributed bug fixes, documentation improvements, and small features to open-source projects to sharpen skills and give back.",
    achievements: ["Authored documentation improvements and small utilities used by others"],
    tech: ["GitHub", "JavaScript", "Open Source"],
  },
  // Example extra card
  {
    role: "UI/UX Designer",
    company: "Creative Agency",
    companyUrl: "#",
    date: "2022 — 2023",
    description:
      "Designed sleek and user-friendly interfaces for SaaS apps, focusing on accessibility and conversion optimization.",
    achievements: [
      "Created Figma libraries used by 3 design teams",
      "Raised user engagement by 20% after redesign",
    ],
    tech: ["Figma", "Adobe XD", "Tailwind", "Zeplin"],
  },
];

// Single timeline card with hover animation
function TimelineItem({ item, isLast }) {
  return (
    <div className="relative group">
      {/* Timeline indicator */}
      <div className="absolute left-4 md:left-6 top-1 w-2 h-full flex items-start pointer-events-none" aria-hidden>
        <div className="w-2 h-2 bg-indigo-400 rounded-full mt-1 shadow" />
        <div className={`w-px bg-neutral-800 flex-1 ml-0 ${isLast ? "opacity-0" : "opacity-70"}`} />
      </div>

      {/* CARD: amazing hover effects */}
      <div
        className="ml-10 md:ml-14 relative z-10
         bg-gradient-to-br from-neutral-900 via-neutral-800 to-gray-900 border
         border-neutral-800 rounded-xl p-5 transition
         shadow-lg
         group-hover:scale-[1.035]
         group-hover:shadow-indigo-900/90
         group-hover:border-indigo-400
         group-hover:bg-gradient-to-br group-hover:from-indigo-900/40 group-hover:via-neutral-900 group-hover:to-purple-900
         duration-300
         "
        style={{
          boxShadow: "0 2px 12px 0 rgba(67, 56, 202, .12)",
        }}
      >
        <div className="flex items-start justify-between">
          <div>
            <a href={item.companyUrl} className="text-sm text-indigo-300 font-medium hover:underline">
              {item.role}
            </a>
            <div className="text-neutral-300 font-semibold">{item.company}</div>
          </div>
          <div className="text-sm text-neutral-400">{item.date}</div>
        </div>

        <p className="mt-3 text-neutral-400 text-sm leading-relaxed">{item.description}</p>

        {item.achievements && item.achievements.length > 0 && (
          <ul className="mt-3 text-neutral-400 text-sm list-disc list-inside space-y-1">
            {item.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-1 text-xs bg-neutral-800 rounded text-neutral-300 border border-neutral-700 transition
              group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-105 duration-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
      <div className="smooth-appear">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-sm text-indigo-300 font-medium">Career</h2>
          <h3 className="text-3xl font-extrabold text-white">Experience</h3>
        </div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-4 md:left-6 top-6 bottom-6 w-px bg-neutral-800/60 hidden sm:block" />
          <div className="space-y-6">
            {experienceData.map((exp, idx) => (
              <TimelineItem key={`${exp.company}-${idx}`} item={exp} isLast={idx === experienceData.length - 1} />
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-sm text-neutral-400 text-center max-w-2xl mx-auto">
          <p>
            Want more? I can expand any entry with links to live projects, code samples, or references.<br />
            Easily add new achievements, company logos, even downloadable case studies!
          </p>
        </div>
      </div>
    </section>
  );
}