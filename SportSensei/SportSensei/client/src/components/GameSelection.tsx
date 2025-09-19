import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Target, 
  Activity, 
  Timer,
  CheckCircle
} from "lucide-react";
import { Category } from "./CategorySelection";
import { DisabilityType } from "./DisabilitySubCategories";

interface GameSelectionProps {
  category: Category;
  disabilityType?: DisabilityType;
  onGameSelect: (gameId: string) => void;
  selectedGame?: string;
}

export function GameSelection({ category, disabilityType, onGameSelect, selectedGame }: GameSelectionProps) {
  // Todo: Remove mock data - replace with real game data from backend
  const getGamesForCategory = () => {
    if (category === "disability") {
      switch (disabilityType) {
        case "leg":
          return [
            {
              id: "seated-javelin",
              title: "Seated Javelin Throw",
              description: "Perfect your javelin technique from a seated position",
              difficulty: "Intermediate",
              duration: "5-10 min",
              skills: ["Release angle", "Upper body rotation", "Arm extension"],
              icon: Target
            },
            {
              id: "wheelchair-racing",
              title: "Wheelchair Racing",
              description: "Stroke technique and pace management for racing wheelchairs",
              difficulty: "Advanced", 
              duration: "3-8 min",
              skills: ["Stroke technique", "Pace", "Starting position"],
              icon: Activity
            },
            {
              id: "arm-strength-games",
              title: "Arm Strength Games",
              description: "Medicine ball throw and discus seated throw techniques",
              difficulty: "Beginner",
              duration: "4-7 min",
              skills: ["Upper body power", "Release timing", "Coordination"],
              icon: Zap
            }
          ];
        case "hand":
          return [
            {
              id: "one-hand-shot-put",
              title: "One-hand Shot Put",
              description: "Shot put technique adapted for single arm use",
              difficulty: "Intermediate",
              duration: "4-6 min",
              skills: ["Single arm power", "Balance", "Release technique"],
              icon: Target
            },
            {
              id: "one-hand-javelin",
              title: "One-hand Javelin",
              description: "Javelin throwing with adapted grip and technique",
              difficulty: "Advanced",
              duration: "5-8 min",
              skills: ["Adapted grip", "Body rotation", "Release angle"],
              icon: Activity
            },
            {
              id: "wheelchair-racing-hand",
              title: "Wheelchair Racing",
              description: "Racing technique for hand disability athletes",
              difficulty: "Intermediate",
              duration: "3-8 min",
              skills: ["Adapted stroke", "Rhythm", "Endurance"],
              icon: Zap
            }
          ];
        case "blind":
          return [
            {
              id: "guided-running",
              title: "Guided Running",
              description: "Running technique with audio guidance and safety",
              difficulty: "Beginner",
              duration: "8-15 min",
              skills: ["Pace management", "Safety awareness", "Guide coordination"],
              icon: Activity
            },
            {
              id: "goalball",
              title: "Goalball",
              description: "Ball tracking and defensive positioning using sound",
              difficulty: "Intermediate",
              duration: "5-10 min",
              skills: ["Audio tracking", "Defense", "Team coordination"],
              icon: Target
            },
            {
              id: "audio-target-throw",
              title: "Audio-based Target Throw",
              description: "Precision throwing using audio cues and guidance",
              difficulty: "Beginner",
              duration: "3-6 min",
              skills: ["Audio localization", "Throwing accuracy", "Concentration"],
              icon: Zap
            }
          ];
        default:
          return [];
      }
    }

    // Normal people sports
    return [
      {
        id: "high-jump",
        title: "High Jump",
        description: "Perfect your high jump technique with form analysis",
        difficulty: "Intermediate",
        duration: "5-8 min",
        skills: ["Approach run", "Takeoff", "Bar clearance"],
        icon: Activity
      },
      {
        id: "shot-put",
        title: "Shot Put",
        description: "Improve your shot put power and technique",
        difficulty: "Intermediate", 
        duration: "4-6 min",
        skills: ["Glide technique", "Release angle", "Power generation"],
        icon: Zap
      },
      {
        id: "javelin-throw",
        title: "Javelin Throw",
        description: "Master javelin throwing with precision and distance",
        difficulty: "Advanced",
        duration: "5-10 min", 
        skills: ["Run-up", "Release technique", "Follow-through"],
        icon: Target
      }
    ];
  };

  const games = getGamesForCategory();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Choose Your Training Focus</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Select a specific skill or technique to work on. Upload a video of yourself 
          performing the activity and get personalized AI coaching.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {games.map((game) => {
          const Icon = game.icon;
          const isSelected = selectedGame === game.id;
          
          return (
            <Card 
              key={game.id}
              className={`relative cursor-pointer transition-all duration-200 hover-elevate ${
                isSelected ? 'ring-2 ring-primary ring-offset-2 bg-primary/5' : ''
              }`}
              onClick={() => onGameSelect(game.id)}
              data-testid={`card-game-${game.id}`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{game.title}</h3>
                      {isSelected && (
                        <Badge variant="secondary" className="mt-1">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Selected
                        </Badge>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-6 h-6 text-primary" />
                  )}
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {game.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Badge className={getDifficultyColor(game.difficulty)}>
                      {game.difficulty}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Timer className="w-4 h-4" />
                      <span>{game.duration}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium">Key Skills Analyzed:</p>
                  <div className="flex flex-wrap gap-2">
                    {game.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedGame && (
        <div className="text-center">
          <Button 
            size="lg" 
            className="font-semibold h-12 px-8"
            onClick={() => onGameSelect(selectedGame)}
            data-testid="button-continue-game"
          >
            Start Training Session
          </Button>
        </div>
      )}
    </div>
  );
}