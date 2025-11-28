import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ArrowRight, CheckCircle2, AlertCircle, Lightbulb } from "lucide-react";

const ResumeScanner = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Try Our <span className="gradient-text">Resume Scanner</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            See how your resume matches against any job description in seconds
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Upload Section */}
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Upload Resume</h3>
            </div>
            
            <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer group">
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop your resume here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Supports PDF, DOC, DOCX (Max 5MB)
              </p>
            </div>
          </Card>

          {/* Job Description Section */}
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Paste Job Description</h3>
            </div>
            
            <Textarea
              placeholder="Paste the job description here..."
              className="min-h-[200px] resize-none"
            />
          </Card>
        </div>

        <div className="text-center mb-12">
          <Button size="lg" className="px-12 py-6 text-lg shadow-glow">
            Analyze Match
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Sample Results */}
        <Card className="p-8 glass-card">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4 shadow-glow">
              <span className="text-4xl font-bold gradient-text">87%</span>
            </div>
            <h3 className="text-2xl font-semibold mb-2">Match Score</h3>
            <p className="text-muted-foreground">Your resume is a strong match for this position</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10">
              <CheckCircle2 className="w-8 h-8 mx-auto mb-3 text-green-600" />
              <h4 className="font-semibold mb-2">Matching Skills</h4>
              <p className="text-sm text-muted-foreground">React, TypeScript, Node.js, Python</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/10">
              <AlertCircle className="w-8 h-8 mx-auto mb-3 text-orange-600" />
              <h4 className="font-semibold mb-2">Missing Skills</h4>
              <p className="text-sm text-muted-foreground">AWS, Docker, Kubernetes</p>
            </div>

            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
              <Lightbulb className="w-8 h-8 mx-auto mb-3 text-blue-600" />
              <h4 className="font-semibold mb-2">Improvement Tips</h4>
              <p className="text-sm text-muted-foreground">Add cloud computing experience</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ResumeScanner;
