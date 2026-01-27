import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Palette, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "SQL", "Python"]
    },
    {
      icon: Wrench,
      title: "Frameworks & Libraries",
      skills: ["ReactJS", "Angular", "MaterialUI", "TailwindCSS", "Next.js", "Angular Material", "React Native", "React Native CLI", "Expo", "NativeWind", "Gluestack", "React Navigation", "React Native Reanimated", "React Intl", "React Query", "React Native Gesture Handler", "Lottie Animations", "React Native Vector Icons", "React Native SVG", "React Native Webview"]
    },
    {
      icon: Palette,
      title: "UI Libraries & Design",
      skills: ["Bootstrap", "Prime Flex", "Prime React", "DaisyUI", "Responsive Design", "Cross-browser Compatibility"]
    },
    {
      icon: Database,
      title: "Tools & Technologies",
      skills: ["Git", "Version Control", "REST APIs", "Postman", "Scaler", "Firebase", "Hive Blockchain", "AsyncStorage", "Crypto JS", "Performance Optimization", "Testing", "Debugging"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-glow-primary group animate-slide-in-right"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {category.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="outline"
                      className="bg-background/50 border-primary/20 text-foreground hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 hover:scale-105"
                    >
                      {skill}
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

export default Skills;