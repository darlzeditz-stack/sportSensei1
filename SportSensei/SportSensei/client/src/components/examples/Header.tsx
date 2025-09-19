import { Header } from '../Header';
import { ThemeProvider } from '../ThemeProvider';

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <Header
        username="Alex Johnson"
        currentStep="home"
        onNavigate={(step) => console.log('Navigate to:', step)}
        onLogout={() => console.log('Logout triggered')}
      />
    </ThemeProvider>
  );
}