import { ThemeProvider } from './context/ThemeContext';
import { OnboardingProvider, useOnboarding } from './context/OnboardingContext';
import { BackdropScene } from './components/ui/BackdropScene';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { FeaturesScreen } from './screens/FeaturesScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { LoginScreen } from './screens/LoginScreen';
import { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
import { PersonalizationScreen } from './screens/PersonalizationScreen';
import { FinalSetupScreen } from './screens/FinalSetupScreen';
import { CompletedScreen } from './screens/CompletedScreen';

function OnboardingRouter() {
  const { screen } = useOnboarding();

  switch (screen) {
    case 'splash':
      return <SplashScreen />;
    case 'welcome':
      return <WelcomeScreen />;
    case 'features':
      return <FeaturesScreen />;
    case 'signup':
      return <SignUpScreen />;
    case 'login':
      return <LoginScreen />;
    case 'forgot_password':
      return <ForgotPasswordScreen />;
    case 'personalization':
      return <PersonalizationScreen />;
    case 'final_setup':
      return <FinalSetupScreen />;
    case 'completed':
      return <CompletedScreen />;
    default:
      return <WelcomeScreen />;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <OnboardingProvider>
        <BackdropScene />
        <OnboardingRouter />
      </OnboardingProvider>
    </ThemeProvider>
  );
}
