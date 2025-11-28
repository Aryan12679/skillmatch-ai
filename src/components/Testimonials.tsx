import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Computer Science Student",
    content: "SkillMatch helped me land my dream internship! The ATS score feature was a game-changer. I improved my resume from 62% to 94% match.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer",
    content: "As a fresher, I was struggling to get interview calls. After using SkillMatch, I got 5 interviews in just 2 weeks. Highly recommend!",
    rating: 5,
    avatar: "RV",
  },
  {
    name: "Anjali Desai",
    role: "HR Manager",
    content: "SkillMatch has revolutionized our hiring process. We can now filter through hundreds of resumes in minutes and find the perfect candidates.",
    rating: 5,
    avatar: "AD",
  },
  {
    name: "Vikram Singh",
    role: "Senior Developer",
    content: "The skill gap analysis helped me identify areas to improve. Within 3 months, I got promoted to a senior position. Thank you SkillMatch!",
    rating: 5,
    avatar: "VS",
  },
  {
    name: "Meera Patel",
    role: "Recruiter",
    content: "The recruiter dashboard is incredibly intuitive. We've reduced our time-to-hire by 40% since implementing SkillMatch.",
    rating: 5,
    avatar: "MP",
  },
  {
    name: "Arjun Mehta",
    role: "Recent Graduate",
    content: "I was amazed at how accurately SkillMatch matched my skills to job requirements. Got placed at a top tech company!",
    rating: 5,
    avatar: "AM",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Here's what our users have to say about SkillMatch
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="p-6 hover-lift">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-sm text-muted-foreground mb-6">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
