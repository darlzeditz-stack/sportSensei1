import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun, Home, Trophy, LogOut } from "lucide-react";

interface HeaderProps {
  username: string;
  currentStep: string;
  onNavigate: (step: string) => void;
  onLogout: () => void;
}

export function Header({ username, currentStep, onNavigate, onLogout }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-primary">SportSensei V2</h1>
          <nav className="hidden md:flex items-center space-x-2">
            <Button
              variant={currentStep === "home" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onNavigate("home")}
              data-testid="nav-home"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
            <Button
              variant={currentStep === "leaderboard" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onNavigate("leaderboard")}
              data-testid="nav-leaderboard"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Rankings
            </Button>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Welcome, <span className="font-medium text-foreground">{username}</span>
          </span>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}