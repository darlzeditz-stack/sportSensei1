import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Target, 
  CheckCircle, 
  ArrowRight,
  Play,
  RotateCcw,
  Trophy,
  Lightbulb,
  AlertTriangle
} from "lucide-react";

interface FeedbackScore {
  category: string;
  score: number;
  maxScore: number;
  feedback: string;
}

interface FeedbackData {
  overallScore: number;
  maxOverallScore: number;
  scores: FeedbackScore[];
  strengths: string[];
  improvements: string[];
  nextSteps: string[];
  voiceFeedback: string;
}

interface FeedbackDisplayProps {
  gameId: string;
  feedback: FeedbackData;
  onRetry: () => void;
  onNext: () => void;
}

export function FeedbackDisplay({ gameId, feedback, onRetry, onNext }: FeedbackDisplayProps) {
  const overallPercentage = (feedback.overallScore / feedback.maxOverallScore) * 100;
  
  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Your Performance Analysis</h1>
        <p className="text-xl text-muted-foreground">
          AI-powered coaching feedback based on your uploaded video
        </p>
      </div>

      {/* Overall Score */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-8 text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Overall Performance Score</h2>
            <div className={`text-6xl font-bold ${getScoreColor(overallPercentage)}`}>
              {feedback.overallScore.toFixed(1)}
              <span className="text-2xl text-muted-foreground">/{feedback.maxOverallScore}</span>
            </div>
            <div className="max-w-md mx-auto">
              <Progress 
                value={overallPercentage} 
                className="h-3"
                style={{
                  '--progress-background': getProgressColor(overallPercentage)
                } as any}
              />
            </div>
            <Badge 
              variant={overallPercentage >= 80 ? "default" : overallPercentage >= 60 ? "secondary" : "destructive"}
              className="text-sm px-3 py-1"
            >
              {overallPercentage >= 80 ? "Excellent" : overallPercentage >= 60 ? "Good" : "Needs Improvement"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Detailed Scores */}
        {feedback.scores.map((score, index) => {
          const percentage = (score.score / score.maxScore) * 100;
          return (
            <Card key={index}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center justify-between">
                  {score.category}
                  <span className={`text-2xl font-bold ${getScoreColor(percentage)}`}>
                    {score.score.toFixed(1)}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress 
                  value={percentage} 
                  className="h-2"
                  style={{
                    '--progress-background': getProgressColor(percentage)
                  } as any}
                />
                <p className="text-sm text-muted-foreground">
                  {score.feedback}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Strengths, Improvements, Next Steps */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
          <CardHeader>
            <CardTitle className="text-green-700 dark:text-green-300 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {feedback.strengths.map((strength, index) => (
                <li key={index} className="text-sm flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  {strength}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
          <CardHeader>
            <CardTitle className="text-orange-700 dark:text-orange-300 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Areas to Improve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {feedback.improvements.map((improvement, index) => (
                <li key={index} className="text-sm flex items-start">
                  <AlertTriangle className="w-4 h-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                  {improvement}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
          <CardHeader>
            <CardTitle className="text-blue-700 dark:text-blue-300 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {feedback.nextSteps.map((step, index) => (
                <li key={index} className="text-sm flex items-start">
                  <Target className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  {step}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Voice Feedback */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Play className="w-5 h-5 mr-2" />
            Voice Feedback Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {feedback.voiceFeedback}
          </p>
          <Button variant="outline" className="w-full" data-testid="button-play-audio">
            <Play className="w-4 h-4 mr-2" />
            Play Audio Feedback (Coming Soon)
          </Button>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <Button 
          variant="outline" 
          size="lg"
          onClick={onRetry}
          data-testid="button-retry-upload"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Try Another Video
        </Button>
        <Button 
          size="lg"
          onClick={onNext}
          data-testid="button-view-leaderboard"
        >
          <Trophy className="w-5 h-5 mr-2" />
          View Rankings
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}