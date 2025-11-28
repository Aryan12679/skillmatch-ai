import { Card } from "@/components/ui/card";
import { Code2, Server, Brain, Database } from "lucide-react";

const techCategories = [
  {
    icon: Code2,
    title: "Frontend",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    icon: Server,
    title: "Backend",
    technologies: ["Node.js", "Python", "Flask", "Express"],
  },
  {
    icon: Brain,
    title: "AI & ML",
    technologies: ["Natural Language Processing", "Machine Learning", "TensorFlow", "scikit-learn"],
  },
  {
    icon: Database,
    title: "Database",
    technologies: ["MongoDB", "PostgreSQL", "Firebase", "Redis"],
  },
];

const TechStack = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built with <span className="gradient-text">Modern Tech</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Powered by cutting-edge technologies for maximum performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, idx) => (
            <Card key={idx} className="p-6 hover-lift">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 shadow-md">
                <category.icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="text-lg font-semibold mb-4">{category.title}</h3>
              
              <div className="space-y-2">
                {category.technologies.map((tech, techIdx) => (
                  <div
                    key={techIdx}
                    className="text-sm text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
