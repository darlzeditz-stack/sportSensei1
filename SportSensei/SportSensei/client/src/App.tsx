import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { apiRequest } from "./lib/queryClient";

// Components
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { UsernameEntry } from "@/components/UsernameEntry";
import { CategorySelection, Category } from "@/components/CategorySelection";
import { DisabilitySubCategories, DisabilityType } from "@/components/DisabilitySubCategories";
import { GameSelection } from "@/components/GameSelection";
import { VideoUpload } from "@/components/VideoUpload";
import { FeedbackDisplay } from "@/components/FeedbackDisplay";
import { Leaderboard } from "@/components/Leaderboard";
import { HomeScreen } from "@/components/HomeScreen";

type AppStep = 
  | "username"
  | "home" 
  | "category"
  | "subcategory"
  | "game"
  | "upload"
  | "feedback"
  | "leaderboard";

interface UserState {
  username: string;
  userId?: string;
  category?: Category;
  disabilityType?: DisabilityType;
  selectedGame?: string;
  uploadedVideo?: any;
  lastScore?: number;
}

function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>("username");
  const [userState, setUserState] = useState<UserState>({ username: "" });

  useEffect(() => {
    // Check if user has previously set username
    const savedUsername = localStorage.getItem("sportsensei-username");
    if (savedUsername) {
      setUserState(prev => ({ ...prev, username: savedUsername }));
      setCurrentStep("home");
    }
  }, []);

  const handleUsernameSet = async (username: string) => {
    try {
      // Create or get user from backend
      const userData = {
        username,
        category: "normal", // Default category, will be updated when user selects
        disabilityType: null
      };
      
      const response = await apiRequest("POST", "/api/users", userData);
      const user = await response.json();
      
      setUserState(prev => ({ ...prev, username, userId: user.id }));
      setCurrentStep("home");
    } catch (error) {
      console.error("Error setting username:", error);
      // Fallback to local state if API fails
      setUserState(prev => ({ ...prev, username }));
      setCurrentStep("home");
    }
  };

  const handleCategorySelect = async (category: Category) => {
    setUserState(prev => ({ ...prev, category }));
    
    // Update user's category in the backend
    if (userState.userId) {
      try {
        await apiRequest("POST", "/api/users", {
          username: userState.username,
          category,
          disabilityType: null
        });
      } catch (error) {
        console.error("Error updating user category:", error);
      }
    }
    
    if (category === "disability") {
      setCurrentStep("subcategory");
    } else {
      setCurrentStep("game");
    }
  };

  const handleSubCategorySelect = async (disabilityType: DisabilityType) => {
    setUserState(prev => ({ ...prev, disabilityType }));
    
    // Update user's disability type in the backend
    if (userState.userId) {
      try {
        await apiRequest("POST", "/api/users", {
          username: userState.username,
          category: userState.category,
          disabilityType
        });
      } catch (error) {
        console.error("Error updating user disability type:", error);
      }
    }
    
    setCurrentStep("game");
  };

  const handleGameSelect = (gameId: string) => {
    setUserState(prev => ({ ...prev, selectedGame: gameId }));
    setCurrentStep("upload");
  };

  const handleVideoUploaded = (video: any) => {
    setUserState(prev => ({ ...prev, uploadedVideo: video }));
    setCurrentStep("feedback");
  };

  const handleFeedbackComplete = async (feedbackData: any) => {
    try {
      if (!userState.userId || !userState.selectedGame) {
        throw new Error("Missing user ID or game ID");
      }

      // Upload score to backend
      const scoreData = {
        userId: userState.userId,
        gameId: userState.selectedGame,
        overallScore: feedbackData.overallScore.toString(),
        formScore: feedbackData.scores[0]?.score?.toString() || null,
        powerScore: feedbackData.scores[1]?.score?.toString() || null,
        positionScore: feedbackData.scores[2]?.score?.toString() || null,
        videoFileName: userState.uploadedVideo?.name || null,
        feedbackText: feedbackData.voiceFeedback
      };

      await apiRequest("POST", "/api/scores", scoreData);

      setUserState(prev => ({ ...prev, lastScore: feedbackData.overallScore }));
      console.log(`Score ${feedbackData.overallScore} uploaded to leaderboard for user ${userState.username}`);
      setCurrentStep("leaderboard");
    } catch (error) {
      console.error("Error uploading score:", error);
      // Continue to leaderboard even if upload fails
      setUserState(prev => ({ ...prev, lastScore: feedbackData.overallScore }));
      setCurrentStep("leaderboard");
    }
  };

  const handleNavigate = (step: string) => {
    switch (step) {
      case "home":
        setCurrentStep("home");
        break;
      case "leaderboard":
        setCurrentStep("leaderboard");
        break;
      case "start-training":
        setCurrentStep("category");
        break;
      case "progress":
        // TODO: Implement progress tracking page
        console.log("Progress tracking coming soon!");
        break;
      default:
        setCurrentStep(step as AppStep);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("sportsensei-username");
    setUserState({ username: "" });
    setCurrentStep("username");
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "username":
        return (
          <UsernameEntry
            open={true}
            onUsernameSet={handleUsernameSet}
          />
        );

      case "home":
        return (
          <div className="container py-8">
            <HomeScreen
              username={userState.username}
              onStartTraining={() => setCurrentStep("category")}
              onViewLeaderboard={() => setCurrentStep("leaderboard")}
              onViewProgress={() => handleNavigate("progress")}
            />
          </div>
        );

      case "category":
        return (
          <div className="container py-8">
            <CategorySelection
              onCategorySelect={handleCategorySelect}
              selectedCategory={userState.category}
            />
          </div>
        );

      case "subcategory":
        return (
          <div className="container py-8">
            <DisabilitySubCategories
              onSubCategorySelect={handleSubCategorySelect}
              selectedSubCategory={userState.disabilityType}
            />
          </div>
        );

      case "game":
        return (
          <div className="container py-8">
            <GameSelection
              category={userState.category!}
              disabilityType={userState.disabilityType}
              onGameSelect={handleGameSelect}
              selectedGame={userState.selectedGame}
            />
          </div>
        );

      case "upload":
        return (
          <div className="container py-8">
            <VideoUpload
              onVideoUploaded={handleVideoUploaded}
              gameId={userState.selectedGame}
            />
          </div>
        );

      case "feedback":
        // Todo: Remove mock feedback data - get real AI analysis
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
          <div className="container py-8">
            <FeedbackDisplay
              gameId={userState.selectedGame!}
              feedback={mockFeedback}
              onRetry={() => setCurrentStep("upload")}
              onNext={() => handleFeedbackComplete(mockFeedback)}
            />
          </div>
        );

      case "leaderboard":
        return (
          <div className="container py-8">
            <Leaderboard
              category={userState.category!}
              disabilityType={userState.disabilityType}
              gameId={userState.selectedGame}
              currentUser={userState.username}
            />
          </div>
        );

      default:
        return (
          <div className="container py-8">
            <HomeScreen
              username={userState.username}
              onStartTraining={() => setCurrentStep("category")}
              onViewLeaderboard={() => setCurrentStep("leaderboard")}
              onViewProgress={() => handleNavigate("progress")}
            />
          </div>
        );
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <div className="min-h-screen bg-background">
            {currentStep !== "username" && (
              <Header
                username={userState.username}
                currentStep={currentStep}
                onNavigate={handleNavigate}
                onLogout={handleLogout}
              />
            )}
            
            <main className="min-h-[calc(100vh-4rem)]">
              {renderCurrentStep()}
            </main>
          </div>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;