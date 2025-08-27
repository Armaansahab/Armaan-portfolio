import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      year: "2018-2022",
      qualification: "Bachelor in Computer Science",
      institution: "RGPV University", 
      cgpa: "8.6/10",
      type: "Bachelor's Degree"
    },
    {
      year: "2017-2018", 
      qualification: "12th Standard",
      institution: "St. Michael's Sr Sec School",
      cgpa: "80%",
      type: "Higher Secondary"
    },
    {
      year: "2015-2016",
      qualification: "10th Standard", 
      institution: "St. Michael's Sr Sec School",
      cgpa: "79%",
      type: "Secondary School"
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Education
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My academic journey and qualifications
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <Card 
              key={index}
              className="bg-card-gradient border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elegant group animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                      <GraduationCap className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {edu.qualification}
                      </CardTitle>
                      <p className="text-accent font-medium">{edu.institution}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-sm">{edu.year}</span>
                    </div>
                    <div className="flex items-center gap-1 text-primary font-semibold mt-1">
                      <Award size={16} />
                      <span>{edu.cgpa}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  {edu.type}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;