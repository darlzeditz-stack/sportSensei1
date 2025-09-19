import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Play, 
  Trophy, 
  BarChart3, 
  Target,
  ArrowRight
} from "lucide-react";

interface HomeScreenProps {
  username: string;
  onStartTraining: () => void;
  onViewLeaderboard: () => void;
  onViewProgress: () => void;
}

export function HomeScreen({ username, onStartTraining, onViewLeaderboard, onViewProgress }: HomeScreenProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back, {username}!
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Ready to continue your athletic journey? Choose your training focus and let 
          our AI coach help you improve your performance.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card 
          className="cursor-pointer hover-elevate transition-all duration-200 border-primary/20 bg-primary/5"
          onClick={onStartTraining}
          data-testid="card-start-training"
        >
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Start Training</h3>
              <p className="text-muted-foreground mb-4">
                Upload videos and get AI-powered feedback to improve your technique.
              </p>
              <div className="flex items-center text-primary font-medium">
                <span>Begin Session</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover-elevate transition-all duration-200"
          onClick={onViewLeaderboard}
          data-testid="card-view-rankings"
        >
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">View Rankings</h3>
              <p className="text-muted-foreground mb-4">
                See how you stack up against other athletes in your category.
              </p>
              <div className="flex items-center text-yellow-600 font-medium">
                <span>Check Rankings</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover-elevate transition-all duration-200"
          onClick={onViewProgress}
          data-testid="card-view-progress"
        >
          <CardContent className="p-6 space-y-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-muted-foreground mb-4">
                Monitor your improvement over time with detailed analytics.
              </p>
              <div className="flex items-center text-green-600 font-medium">
                <span>View Progress</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium">Basketball Free Throw</p>
                <p className="text-sm text-muted-foreground">Score: 8.2/10</p>
              </div>
              <span className="text-sm text-muted-foreground">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium">Tennis Serve</p>
                <p className="text-sm text-muted-foreground">Score: 7.8/10</p>
              </div>
              <span className="text-sm text-muted-foreground">1 day ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium">Running Form</p>
                <p className="text-sm text-muted-foreground">Score: 8.5/10</p>
              </div>
              <span className="text-sm text-muted-foreground">3 days ago</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}