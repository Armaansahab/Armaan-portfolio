import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-90"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Syed Armaan Ali
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">
              Frontend Developer React & React Native Specialist
            </p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              3+ years of experience building scalable web applications across multiple domains including 
              school management, astro labs, and Mobile Application.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center items-center">
            <a href="tel:+917049369058" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <Phone size={18} />
              <span>+91 7049369058</span>
            </a>
            <a href="mailto:asyedarmaan345@gmail.com" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <Mail size={18} />
              <span>asyedarmaan345@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/syed-armaan-833755211" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/Armaansahab" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
              <Github size={18} />
              <span>GitHub</span>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm"
            >
              View My Work
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            >
              Get In Touch
            </Button>
            <Button 
              variant="default"
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a 
                href="/cv-armaan.pdf" 
                download="cv-armaan.pdf"
                className="no-underline"
              >
                Download CV
              </a>
            </Button>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection('experience')}
              className="text-white/80 hover:text-white"
            >
              <ArrowDown size={24} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;