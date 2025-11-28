import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ArrowRight, CheckCircle2, AlertCircle, Lightbulb, X, FileText, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface AnalysisResult {
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  improvementTips: string[];
}

const ResumeScanner = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF, DOC, or DOCX file",
        variant: "destructive",
      });
      return;
    }

    if (file.size > maxSize) {
      toast({
        title: "File too large",
        description: "Please upload a file smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    toast({
      title: "File uploaded successfully",
      description: `${file.name} is ready to analyze`,
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast({
        title: "No resume uploaded",
        description: "Please upload your resume first",
        variant: "destructive",
      });
      return;
    }

    if (!jobDescription.trim()) {
      toast({
        title: "No job description",
        description: "Please paste the job description",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('analyze-resume', {
        body: { jobDescription }
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setAnalysisResult(data);
      toast({
        title: "Analysis complete!",
        description: `Your resume scores ${data.matchScore}% match`,
      });
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: "Analysis failed",
        description: error.message || "Failed to analyze resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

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
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileInputChange}
              className="hidden"
            />
            
            {!selectedFile ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer ${
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Upload className={`w-12 h-12 mx-auto mb-4 transition-colors ${
                  isDragging ? "text-primary" : "text-muted-foreground"
                }`} />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag and drop your resume here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground">
                  Supports PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>
            ) : (
              <div className="border border-border rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{selectedFile.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(selectedFile.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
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
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </Card>
        </div>

        <div className="text-center mb-12">
          <Button 
            size="lg" 
            className="px-12 py-6 text-lg shadow-glow"
            onClick={handleAnalyze}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Match
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </div>

        {/* Results */}
        {analysisResult && (
          <Card className="p-8 glass-card animate-fade-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 mb-4 shadow-glow">
                <span className="text-4xl font-bold gradient-text">{analysisResult.matchScore}%</span>
              </div>
              <h3 className="text-2xl font-semibold mb-2">Match Score</h3>
              <p className="text-muted-foreground">
                {analysisResult.matchScore >= 80 ? 'Excellent match!' : 
                 analysisResult.matchScore >= 60 ? 'Good match with room for improvement' : 
                 'Consider strengthening your skills'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-3 text-green-600" />
                <h4 className="font-semibold mb-2">Matching Skills</h4>
                <div className="space-y-1">
                  {analysisResult.matchingSkills.map((skill, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground bg-green-500/5 px-2 py-1 rounded">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/10">
                <AlertCircle className="w-8 h-8 mx-auto mb-3 text-orange-600" />
                <h4 className="font-semibold mb-2">Missing Skills</h4>
                <div className="space-y-1">
                  {analysisResult.missingSkills.map((skill, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground bg-orange-500/5 px-2 py-1 rounded">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
                <Lightbulb className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                <h4 className="font-semibold mb-2">Improvement Tips</h4>
                <div className="space-y-2 text-left">
                  {analysisResult.improvementTips.map((tip, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground bg-blue-500/5 px-3 py-2 rounded">
                      • {tip}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
};

export default ResumeScanner;
