import { FileSearch, Target, CheckCircle2, Users, Lightbulb, Briefcase } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "Smart Resume Parsing",
    description: "Advanced AI extracts and analyzes every detail from your resume with precision",
  },
  {
    icon: Target,
    title: "Skill-to-Job Matching",
    description: "Intelligent matching algorithm connects your skills to perfect job opportunities",
  },
  {
    icon: CheckCircle2,
    title: "ATS Compatibility Check",
    description: "Ensure your resume passes Applicant Tracking Systems with flying colors",
  },
  {
    icon: Users,
    title: "Interview Readiness Score",
    description: "Get personalized insights on your interview preparation and readiness",
  },
  {
    icon: Lightbulb,
    title: "Resume Keyword Optimization",
    description: "Optimize your resume with industry-specific keywords for maximum impact",
  },
  {
    icon: Briefcase,
    title: "Recruiter Dashboard",
    description: "Powerful tools for HR professionals to find the perfect candidates quickly",
  },
];

const Features = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Key <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to ace your job search and hiring process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="glass-card p-8 rounded-2xl hover-lift"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 shadow-md">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
