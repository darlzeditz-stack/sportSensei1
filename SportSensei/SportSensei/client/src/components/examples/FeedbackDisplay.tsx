import { FeedbackDisplay } from '../FeedbackDisplay';

export default function FeedbackDisplayExample() {
  // Todo: Remove mock data
  const mockFeedback = {
    overallScore: 8.2,
    maxOverallScore: 10,
    scores: [
      {
        category: "Form & Technique",
        score: 8.5,
        maxScore: 10,
        feedback: "Excellent arm extension and follow-through. Your release angle is very close to optimal."
      },
      {
        category: "Power & Speed",
        score: 7.8,
        maxScore: 10,
        feedback: "Good power generation. Focus on explosive hip drive for more distance."
      },
      {
        category: "Positioning",
        score: 8.3,
        maxScore: 10,
        feedback: "Great stance and approach. Consistent footwork throughout the throw."
      }
    ],
    strengths: [
      "Consistent release angle close to 45 degrees",
      "Strong core engagement throughout movement",
      "Excellent balance and stability"
    ],
    improvements: [
      "Increase hip rotation speed for more power",
      "Work on grip strength for better control",
      "Extend follow-through for maximum distance"
    ],
    nextSteps: [
      "Practice explosive hip drive exercises",
      "Record slow-motion videos to analyze technique",
      "Focus on grip strengthening workouts"
    ],
    voiceFeedback: "Overall excellent performance! Your technique shows great fundamentals with consistent form and good balance. Focus on increasing your hip rotation speed and extending your follow-through to maximize power and distance."
  };

  return (
    <div className="p-6">
      <FeedbackDisplay
        gameId="basketball-shooting"
        feedback={mockFeedback}
        onRetry={() => console.log('Retry triggered')}
        onNext={() => console.log('Next triggered')}
      />
    </div>
  );
}