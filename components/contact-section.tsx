import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-primary font-mono text-sm mb-4">04. What&apos;s Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
        <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
          I&apos;m currently looking for new opportunities and my inbox is always open. 
          Whether you have a question, want to discuss a project, or just want to say hi, 
          I&apos;ll try my best to get back to you!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 px-8"
            asChild
          >
            <a href="mailto:temitopesonaike@yahoo.com">
              <Mail className="w-5 h-5 mr-2" />
              Say Hello
            </a>
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            <span className="text-sm">temitopesonaike@yahoo.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm">+234 706 810 2642</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  );
}
