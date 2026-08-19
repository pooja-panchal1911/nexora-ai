import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { Login } from './pages/auth/Login';
import { Register, ForgotPassword } from './pages/auth/Register';
import { Dashboard } from './pages/Dashboard';
import { Playground } from './pages/Playground';
import { Chat } from './pages/Chat';
import { ImageGenerator } from './pages/ImageGenerator';
import { WritingAssistant } from './pages/WritingAssistant';
import { CodeAssistant } from './pages/CodeAssistant';
import { Projects } from './pages/Projects';
import { ProjectDetails } from './pages/ProjectDetails';
import { Analytics } from './pages/Analytics';
import { Team } from './pages/Team';
import { Billing } from './pages/Billing';
import { Integrations } from './pages/Integrations';
import { ApiKeys } from './pages/ApiKeys';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { HelpCenter } from './pages/HelpCenter';
import { NotFound } from './pages/NotFound';

const AppRouter: React.FC = () => {
  const { currentScreen, isAuthenticated } = useApp();

  // Auth pages (full screen without dashboard layout)
  if (currentScreen === 'login') {
    return <Login />;
  }
  if (currentScreen === 'register') {
    return <Register />;
  }
  if (currentScreen === 'forgot-password') {
    return <ForgotPassword />;
  }

  // Not found full page if screen is unknown
  if (currentScreen === 'not-found') {
    return <NotFound />;
  }

  // Main Dashboard App Screens
  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'playground':
        return <Playground />;
      case 'chat':
        return <Chat />;
      case 'image-generator':
        return <ImageGenerator />;
      case 'writing-assistant':
        return <WritingAssistant />;
      case 'code-assistant':
        return <CodeAssistant />;
      case 'projects':
        return <Projects />;
      case 'project-details':
        return <ProjectDetails />;
      case 'analytics':
        return <Analytics />;
      case 'team':
        return <Team />;
      case 'billing':
        return <Billing />;
      case 'integrations':
        return <Integrations />;
      case 'api-keys':
        return <ApiKeys />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return <Profile />;
      case 'help':
        return <HelpCenter />;
      default:
        return <Dashboard />;
    }
  };

  return <AppLayout>{renderScreen()}</AppLayout>;
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
