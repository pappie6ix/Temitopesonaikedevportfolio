import { Code2, Palette, Zap } from "lucide-react";

const skills = [
  { category: "Frontend", items: ["React", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  { category: "Styling", items: ["Tailwind CSS", "Responsive Design", "CSS Animations"] },
  { category: "Tools", items: ["Git", "GitHub", "REST APIs", "GraphQL"] },
  { category: "Other", items: ["Python", "Rust"] },
];

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code with modern best practices",
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Creating intuitive, user-friendly interfaces that delight users",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and responsiveness",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            <span className="text-primary font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              I&apos;m a passionate Frontend Developer with a strong focus on crafting 
              pixel-perfect, accessible digital experiences for the web. My journey 
              in web development started with curiosity and has evolved into a deep 
              expertise in building real-time, data-driven applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently, I specialize in building responsive web dashboards for crypto 
              tools using React and modern frontend technologies. I love working at 
              the intersection of design and development, creating experiences that 
              are both beautiful and performant.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, 
              contributing to open source, or optimizing the performance of web applications.
            </p>

            <div className="pt-4">
              <p className="text-foreground font-medium mb-4">Technologies I work with:</p>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category}>
                    <p className="text-primary text-sm font-mono mb-2">{skillGroup.category}</p>
                    <ul className="space-y-1">
                      {skillGroup.items.slice(0, 3).map((skill) => (
                        <li key={skill} className="text-muted-foreground text-sm flex items-center gap-2">
                          <span className="text-primary">▹</span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <highlight.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold mb-2">{highlight.title}</h3>
                    <p className="text-muted-foreground text-sm">{highlight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
