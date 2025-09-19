import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Trophy, 
  Medal, 
  Award,
  TrendingUp,
  Calendar,
  Target
} from "lucide-react";
import { Category } from "./CategorySelection";
import { DisabilityType } from "./DisabilitySubCategories";
import { useQuery } from "@tanstack/react-query";

interface LeaderboardProps {
  category: Category;
  disabilityType?: DisabilityType;
  gameId?: string;
  currentUser: string;
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  improvement: number;
  lastActive: string;
  isCurrentUser?: boolean;
}

interface ScoreWithUser {
  id: string;
  userId: string;
  gameId: string;
  overallScore: string;
  formScore: string | null;
  powerScore: string | null;
  positionScore: string | null;
  videoFileName: string | null;
  feedbackText: string | null;
  createdAt: string;
  user: {
    id: string;
    username: string;
    category: string;
    disabilityType: string | null;
    createdAt: string;
  };
}

export function Leaderboard({ category, disabilityType, gameId, currentUser }: LeaderboardProps) {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  
  // Fetch leaderboard data from backend
  const { data: scoresData, isLoading } = useQuery({
    queryKey: ["/api/leaderboard", gameId, category, disabilityType],
    queryFn: async () => {
      if (!gameId) return [];
      
      const params = new URLSearchParams({
        category,
        ...(disabilityType && { disabilityType })
      });
      
      const response = await fetch(`/api/leaderboard/${gameId}?${params}`);
      if (!response.ok) throw new Error('Failed to fetch leaderboard');
      return await response.json() as ScoreWithUser[];
    },
    enabled: !!gameId
  });

  useEffect(() => {
    if (scoresData) {
      // Transform backend data to leaderboard format
      const transformedData: LeaderboardEntry[] = scoresData.map((score, index) => ({
        rank: index + 1,
        username: score.user.username,
        score: parseFloat(score.overallScore),
        improvement: 0.5, // Todo: Calculate real improvement from previous scores
        lastActive: formatTimeAgo(score.createdAt),
        isCurrentUser: score.user.username === currentUser
      }));
      
      setLeaderboardData(transformedData);
    }
  }, [scoresData, currentUser]);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return diffInMinutes === 0 ? "Just now" : `${diffInMinutes} min ago`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    }
  };

  // Show loading state or fallback to mock data if no real data
  const displayData = leaderboardData.length > 0 ? leaderboardData : [
    { rank: 1, username: currentUser, score: 8.2, improvement: 0.5, lastActive: "Just now", isCurrentUser: true }
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getImprovementColor = (improvement: number) => {
    if (improvement > 0) return "text-green-600";
    if (improvement < 0) return "text-red-600";
    return "text-muted-foreground";
  };

  const getCategoryTitle = () => {
    if (category === "disability" && disabilityType) {
      const typeMap = {
        leg: "Leg Disability",
        hand: "One/Two Hand Disability", 
        blind: "Blind People"
      };
      return typeMap[disabilityType];
    }
    
    const categoryMap = {
      normal: "Normal People",
      disability: "People with Disability"
    };
    return categoryMap[category];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Leaderboard</h1>
        <div className="space-y-2">
          <p className="text-xl text-muted-foreground">
            {getCategoryTitle()} Rankings
          </p>
          <Badge variant="secondary" className="text-sm">
            {gameId ? gameId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'All Activities'}
          </Badge>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="space-y-2">
              <Target className="w-8 h-8 text-primary mx-auto" />
              <p className="text-2xl font-bold">
                {displayData.find(entry => entry.isCurrentUser)?.rank || '-'}
              </p>
              <p className="text-sm text-muted-foreground">Your Rank</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="space-y-2">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto" />
              <p className="text-2xl font-bold">
                {displayData.find(entry => entry.isCurrentUser)?.score || '-'}
              </p>
              <p className="text-sm text-muted-foreground">Your Best Score</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <div className="space-y-2">
              <Calendar className="w-8 h-8 text-blue-600 mx-auto" />
              <p className="text-2xl font-bold">{displayData.length}</p>
              <p className="text-sm text-muted-foreground">Active Athletes</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="w-5 h-5 mr-2" />
            Top Performers
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="space-y-1">
            {isLoading ? (
              <div className="flex items-center justify-center p-8">
                <div className="text-muted-foreground">Loading leaderboard...</div>
              </div>
            ) : (
              displayData.map((entry) => (
              <div
                key={entry.username}
                className={`flex items-center justify-between p-4 hover-elevate transition-colors ${
                  entry.isCurrentUser 
                    ? 'bg-primary/5 border border-primary/20 rounded-lg mx-4 my-2' 
                    : 'border-b last:border-b-0'
                }`}
                data-testid={`leaderboard-entry-${entry.rank}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {entry.username.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <p className={`font-semibold ${entry.isCurrentUser ? 'text-primary' : ''}`}>
                      {entry.username}
                      {entry.isCurrentUser && <Badge variant="secondary" className="ml-2 text-xs">You</Badge>}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Last active: {entry.lastActive}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold">{entry.score.toFixed(1)}</p>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className={`w-3 h-3 ${getImprovementColor(entry.improvement)}`} />
                    <span className={`text-xs font-medium ${getImprovementColor(entry.improvement)}`}>
                      {entry.improvement > 0 ? '+' : ''}{entry.improvement.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
              <Trophy className="w-6 h-6 text-yellow-600" />
              <div>
                <p className="font-semibold text-sm">Top 5 Finish</p>
                <p className="text-xs text-muted-foreground">Great improvement!</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-semibold text-sm">Personal Best</p>
                <p className="text-xs text-muted-foreground">New high score</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <Target className="w-6 h-6 text-blue-600" />
              <div>
                <p className="font-semibold text-sm">Consistency</p>
                <p className="text-xs text-muted-foreground">5 sessions this week</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}