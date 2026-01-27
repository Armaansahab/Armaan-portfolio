import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "DocBrella",
      position: "React Native Developer",
      duration: "Sep 2024 - Present",
      location: "Bangalore, India",
      description: "Developing a comprehensive healthcare platform mobile application connecting patients with healthcare providers. Implemented appointment booking, telemedicine consultations, prescription management, and health records storage with secure HIPAA-compliant data handling using React Native CLI.",
      technologies: ["React Native CLI", "Telemedicine", "Healthcare APIs", "Firebase", "Secure Storage"]
    },
    {
      company: "Tienext",
      position: "Frontend Engineer",
      duration: "Jul 2024 - Present",
      location: "Kolkata, India",
      description: "Developed and maintained high-quality web applications using ReactJS and MaterialUI, focusing on performance and responsive design. Collaborated with backend teams to implement seamless communication for payments. Participated in code reviews, testing, and debugging to ensure high-quality, scalable deliverables.",
      technologies: ["ReactJS", "MaterialUI", "JavaScript", "REST APIs"]
    },
    {
      company: "Orange Antelopes",
      position: "Frontend Developer", 
      duration: "Jan 2023 - June 2024",
      location: "Delhi, India",
      description: "Implemented features such as online assignment submissions, emergency notifications, and real-time dashboards for seamless user experience. Worked closely with design teams to implement pixel-perfect interfaces using Angular Material components.",
      technologies: ["Angular", "Angular Material", "Real-time Dashboards", "Notifications"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My journey in frontend development across various domains and technologies
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <Card 
              key={index} 
              className="bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elegant group animate-scale-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {exp.position}
                    </CardTitle>
                    <CardDescription className="text-lg font-medium text-accent">
                      {exp.company}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col md:items-end space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-card-foreground/90 leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;