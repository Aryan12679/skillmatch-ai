import { Zap, Shield, Target, Users } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "AI-Driven Accuracy",
    description: "Our advanced AI algorithms provide unmatched precision in resume-job matching",
  },
  {
    icon: Shield,
    title: "Fast & Secure",
    description: "Lightning-fast analysis with enterprise-grade security for your data",
  },
  {
    icon: Target,
    title: "High ATS Optimization",
    description: "Maximize your chances with resumes optimized for Applicant Tracking Systems",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "Join 50K+ students, professionals, and recruiters who trust SkillMatch",
  },
];

const WhyChoose = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">SkillMatch</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            The smartest way to match resumes with opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl glass-card hover-lift"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-md group-hover:shadow-glow transition-shadow">
                  <reason.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
                  <p className="text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
