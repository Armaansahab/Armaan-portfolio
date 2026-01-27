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
      featured: true,
      showLiveDemo: false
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
      featured: false,
      showLiveDemo: false
    },
    {
      title: "Product Buying Platform",
      description: "Developed a product buying platform using ReactJS and TailwindCSS, featuring comprehensive catalog, real-time notifications, and personalized dashboards for buyers and sellers.",
      technologies: ["ReactJS", "TailwindCSS", "Notifications", "Dashboards"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      showLiveDemo: false
    },
    {
      title: "DocBrella App",
      description: "Comprehensive healthcare platform connecting patients with healthcare providers. Features appointment booking, telemedicine consultations, prescription management, and health records storage with secure HIPAA-compliant data handling.",
      technologies: ["React Native CLI", "Gluestack", "Telemedicine", "Healthcare APIs", "Secure Storage"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.docbrella.android&hl=en_IN",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Productiviti",
      description: "Productivity suite mobile application for task management, time tracking, and team collaboration. Includes integrated calendar, project dashboards, and analytics to boost team efficiency.",
      technologies: ["React Native", "Redux", "REST APIs", "Real-time Updates", "Web-Hooks", "GlueStack"],
      liveUrl: "https://www.productiviti.io/",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Wakanda Books",
      description: "All-in-one business management platform empowering African entrepreneurs to streamline operations. Simplifies inventory tracking, invoice generation, sales recording, and financial management. Enables small business owners to minimize administrative overhead and maximize growth opportunities across shops, salons, boutiques, and warehouses.",
      technologies: ["React Native", "Firebase", "Business Analytics", "Inventory Management", "Context-API"],
      liveUrl: "https://play.google.com/store/apps/details?id=com.titandeploy.apps.wakandabooks",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Ecency Mobile",
      description: "A revolutionary decentralized social blogging application that transforms the way users create, share, and monetize content through blockchain technology. Built on the Hive blockchain with React Native, this comprehensive platform empowers creators to publish content freely while earning real cryptocurrency rewards. Features a complete social blogging ecosystem with rich content creation capabilities, true decentralization, user ownership of accounts and data, and a sophisticated reward system where creators earn cryptocurrency for quality content and curators earn for discovering valuable posts.",
      technologies: ["React Native", "Hive Blockchain", "Crypto JS", "AsyncStorage", "React Navigation", "React Native Camera", "Navigation"],
      liveUrl: "https://play.google.com/store/apps/details?id=app.esteem.mobile.android&pcampaignid=web_share",
      githubUrl: "#",
      featured: true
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
              className={`bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elegant group animate-scale-in ${project.featured ? 'md:col-span-1' : ''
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
                  {project.liveUrl !== "#" && project.showLiveDemo !== false && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/10"
                      asChild
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </Button>
                  )}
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