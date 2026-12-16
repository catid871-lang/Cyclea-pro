import { ThemeProvider } from './context/ThemeContext';
import { OnboardingProvider, useOnboarding } from './context/OnboardingContext';
import { BackdropScene } from './components/ui/BackdropScene';
import { MainAppShell } from './components/app/MainAppShell';
import { SplashScreen } from './screens/SplashScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { FeaturesScreen } from './screens/FeaturesScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { LoginScreen } from './screens/LoginScreen';
import { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
import { PersonalizationScreen } from './screens/PersonalizationScreen';
import { FinalSetupScreen } from './screens/FinalSetupScreen';
import { CompletedScreen } from './screens/CompletedScreen';
import { CeMoisTab } from './screens/app/CeMoisTab';
import { MadovaTab } from './screens/app/MadovaTab';
import { LeconTab } from './screens/app/LeconTab';
import { ParametresTab } from './screens/app/ParametresTab';

function MainTabRouter() {
  const { activeTab } = useOnboarding();

  return (
    <MainAppShell>
      {activeTab === 'ce_mois' && <CeMoisTab />}
      {activeTab === 'madova' && <MadovaTab />}
      {activeTab === 'lecon' && <LeconTab />}
      {activeTab === 'parametres' && <ParametresTab />}
    </MainAppShell>
  );
}

function CycleaRouter() {
  const { screen, inMainApp, user } = useOnboarding();

  if (inMainApp && user) {
    return <MainTabRouter />;
  }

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
        <CycleaRouter />
      </OnboardingProvider>
    </ThemeProvider>
  );
}
