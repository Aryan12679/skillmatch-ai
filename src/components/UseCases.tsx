import { GraduationCap, Briefcase, TrendingUp, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const useCases = [
  {
    icon: GraduationCap,
    title: "For Students",
    subtitle: "Internship Matching",
    description: "Find the perfect internship opportunities that match your academic background and skills",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Briefcase,
    title: "For Freshers",
    subtitle: "Resume Strengthening",
    description: "Build a powerful resume that stands out to recruiters and gets you interviews",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: TrendingUp,
    title: "For Professionals",
    subtitle: "Career Growth",
    description: "Advance your career with targeted resume optimization for senior positions",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Building2,
    title: "For HR & Recruiters",
    subtitle: "Quick Filtering",
    description: "Streamline hiring with intelligent candidate matching and scoring",
    color: "from-green-500 to-emerald-500",
  },
];

const UseCases = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="gradient-text">Everyone</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're starting out or scaling up, we've got you covered
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {useCases.map((useCase, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden p-8 hover-lift cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 shadow-md group-hover:shadow-glow transition-shadow">
                  <useCase.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{useCase.title}</h3>
                <p className="text-primary font-semibold mb-4">{useCase.subtitle}</p>
                <p className="text-muted-foreground">{useCase.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
