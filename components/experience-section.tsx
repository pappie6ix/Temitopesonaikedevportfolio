"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    company: "Freelance",
    role: "Frontend Developer",
    period: "2020 — Present",
    description: [
      "Built and deployed responsive web dashboards for crypto tools using React and modern frontend technologies",
      "Designed intuitive, user-friendly interfaces for real-time data visualization",
      "Integrated REST and blockchain APIs to display live market data and analytics",
      "Optimized application performance, improving load speed and responsiveness",
      "Collaborated with clients to deliver custom frontend solutions tailored to user needs",
    ],
    technologies: ["React", "TypeScript", "REST APIs", "GraphQL"],
  },
  {
    company: "HIIT Plc",
    role: "Frontend Developer Intern",
    period: "Jan 2024 — July 2024",
    description: [
      "Developed and maintained frontend applications using HTML, CSS, and JavaScript",
      "Improved page load speed by 40% through optimization and lazy loading techniques",
      "Implemented API integrations and contributed to migration from REST to GraphQL",
      "Increased code reliability by 35% through comprehensive testing and debugging",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "GraphQL"],
  },
  {
    company: "Digital Creations",
    role: "Junior Web Developer",
    period: "2019 — 2020",
    description: [
      "Built and deployed 10+ responsive websites for various clients",
      "Created reusable UI components, improving development speed by 25%",
      "Improved SEO rankings by ~15 positions through frontend optimization",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "SEO"],
  },
];

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            <span className="text-primary font-mono text-xl mr-2">02.</span>
            Experience
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tab List */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
            {experiences.map((exp, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={cn(
                  "px-4 py-3 text-sm font-mono text-left whitespace-nowrap transition-all duration-300 border-b-2 md:border-b-0 md:border-l-2 -mb-px md:mb-0 md:-ml-px",
                  activeTab === index
                    ? "text-primary border-primary bg-primary/5"
                    : "text-muted-foreground border-transparent hover:text-primary hover:bg-primary/5"
                )}
              >
                {exp.company}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 min-h-[300px]">
            <div key={activeTab} className="animate-in fade-in duration-300">
              <h3 className="text-xl font-semibold text-foreground mb-1">
                {experiences[activeTab].role}{" "}
                <span className="text-primary">@ {experiences[activeTab].company}</span>
              </h3>
              <p className="text-muted-foreground font-mono text-sm mb-6">
                {experiences[activeTab].period}
              </p>
              <ul className="space-y-4">
                {experiences[activeTab].description.map((item, index) => (
                  <li key={index} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-6">
                {experiences[activeTab].technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
