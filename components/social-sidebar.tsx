import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:temitopesonaike@yahoo.com", label: "Email" },
];

export function SocialSidebar() {
  return (
    <>
      {/* Left Sidebar - Social Links */}
      <div className="hidden md:flex fixed left-6 lg:left-12 bottom-0 flex-col items-center gap-6 z-30">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300"
            aria-label={link.label}
          >
            <link.icon className="w-5 h-5" />
          </a>
        ))}
        <div className="w-px h-24 bg-muted-foreground/50" />
      </div>

      {/* Right Sidebar - Email */}
      <div className="hidden md:flex fixed right-6 lg:right-12 bottom-0 flex-col items-center gap-6 z-30">
        <a
          href="mailto:temitopesonaike@yahoo.com"
          className="text-muted-foreground hover:text-primary transition-colors duration-300 font-mono text-xs tracking-widest"
          style={{ writingMode: "vertical-rl" }}
        >
          temitopesonaike@yahoo.com
        </a>
        <div className="w-px h-24 bg-muted-foreground/50" />
      </div>
    </>
  );
}
