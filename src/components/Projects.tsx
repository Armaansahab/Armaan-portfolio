import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "School Management System",
      description: "A comprehensive web application for managing school operations including student enrollment, attendance tracking, grade management, and parent-teacher communication. Features real-time dashboards and emergency notification system.",
      technologies: ["ReactJS", "MaterialUI", "Real-time APIs", "Responsive Design"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "E-commerce Platform",
      description: "Modern e-commerce solution with product catalog, shopping cart functionality, payment integration, and user authentication. Built with performance and scalability in mind.",
      technologies: ["Angular", "TypeScript", "Payment APIs", "Angular Material"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Astro Labs Project",
      description: "Interactive web application for astronomical data visualization and analysis. Features dynamic charts, real-time data processing, and responsive design for both desktop and mobile users.",
      technologies: ["ReactJS", "Data Visualization", "Charts", "API Integration"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Product Buying Platform",
      description: "Developed a product buying platform using ReactJS and TailwindCSS, featuring comprehensive catalog, real-time notifications, and personalized dashboards for buyers and sellers.",
      technologies: ["ReactJS", "TailwindCSS", "Notifications", "Dashboards"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my work across different domains and technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className={`bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elegant group animate-scale-in ${
                project.featured ? 'md:col-span-1' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    {project.featured && (
                      <Badge className="bg-accent text-accent-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-card-foreground/80 leading-relaxed">
                    {project.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  {/* <Button 
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/10"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </Button> */}
                  {/* <Button 
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={16} />
                      Code
                    </a>
                  </Button> */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;