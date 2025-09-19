import { ThemeProvider, useTheme } from '../ThemeProvider';
import { Button } from '@/components/ui/button';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      data-testid="button-theme-toggle"
    >
      {theme === "light" ? "🌙" : "☀️"} Toggle Theme
    </Button>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-6 space-y-4">
        <h3 className="text-lg font-semibold">Theme Provider Example</h3>
        <ThemeToggle />
        <div className="p-4 bg-card border rounded-lg">
          <p className="text-card-foreground">This content adapts to the theme</p>
        </div>
      </div>
    </ThemeProvider>
  );
}