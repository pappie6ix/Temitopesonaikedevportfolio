import { ExternalLink, Github, Folder } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const featuredProjects = [
  {
    title: "Real-Time Crypto Dashboard",
    description:
      "A responsive dashboard displaying real-time cryptocurrency data with live price tracking and market insights. Features dynamic UI components for charts and data visualization with optimized performance for smooth real-time updates.",
    technologies: ["React", "TypeScript", "REST APIs", "Chart.js"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio designed and developed to showcase projects with a focus on clean UI/UX and performance optimization. Implemented responsive design for seamless mobile and desktop experiences.",
    technologies: ["React", "HTML", "CSS", "Responsive Design"],
    github: "#",
    live: "#",
  },
];

const otherProjects = [
  {
    title: "E-commerce Dashboard",
    description: "Admin dashboard for managing products, orders, and analytics with real-time data updates.",
    technologies: ["React", "TypeScript", "GraphQL"],
  },
  {
    title: "Weather Application",
    description: "Weather forecast app with location-based data and interactive visualizations.",
    technologies: ["React", "REST API", "CSS"],
  },
  {
    title: "Task Management App",
    description: "Drag-and-drop task board with authentication and real-time collaboration features.",
    technologies: ["React", "TypeScript", "REST API"],
  },
  {
    title: "Blog Platform",
    description: "Markdown-based blog with SEO optimization and responsive design.",
    technologies: ["React", "HTML", "CSS"],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            <span className="text-primary font-mono text-xl mr-2">03.</span>
            Projects
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className={`relative grid md:grid-cols-12 gap-4 items-center ${
                index % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              {/* Project Image Placeholder */}
              <div
                className={`md:col-span-7 relative rounded-lg overflow-hidden bg-card border border-border aspect-video ${
                  index % 2 === 1 ? "md:col-start-6" : ""
                }`}
              >
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-mono text-sm">Project Preview</span>
                </div>
              </div>

              {/* Project Info */}
              <div
                className={`md:col-span-6 md:absolute ${
                  index % 2 === 1 ? "md:left-0" : "md:right-0"
                } z-10`}
              >
                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-4">{project.title}</h3>
                <div className="p-6 bg-card rounded-lg shadow-xl border border-border mb-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div
                  className={`flex flex-wrap gap-3 mb-4 ${
                    index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-muted-foreground font-mono text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className={`flex gap-4 ${
                    index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <a
                    href={project.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View GitHub repository"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.live}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View live project"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="text-center mb-12">
          <h3 className="text-xl font-semibold text-foreground">Other Noteworthy Projects</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 group"
            >
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <Folder className="w-10 h-10 text-primary" />
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View project on GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View live project"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-muted-foreground font-mono text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
