import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { HomeScreen } from './components/screens/HomeScreen';
import { StudyScreen } from './components/screens/StudyScreen';
import { CommunicationScreen } from './components/screens/CommunicationScreen';
import { ReviewScreen } from './components/screens/ReviewScreen';
import { HabitsScreen } from './components/screens/HabitsScreen';
import { ProjectsScreen } from './components/screens/ProjectsScreen';
import { HealthScreen } from './components/screens/HealthScreen';
import { WeeklyReviewScreen } from './components/screens/WeeklyReviewScreen';
import { ProfileModal } from './components/modals/ProfileModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { LoginScreen } from './components/screens/LoginScreen';

function MainLayout() {
  const { activeTab, isAuthenticated, isSidebarCollapsed } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'today':
        return <HomeScreen />;
      case 'study':
        return <StudyScreen />;
      case 'communication':
        return <CommunicationScreen />;
      case 'review':
        return <ReviewScreen />;
      case 'habits':
        return <HabitsScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'health':
        return <HealthScreen />;
      case 'weekly_review':
        return <WeeklyReviewScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white">
      {/* Sidebar & Bottom Navigation */}
      <Navigation />

      {/* Main Content Area (offset on desktop for the left sidebar) */}
      <div className={`${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'} flex flex-col min-h-screen transition-all duration-300`}>
        <Header />

        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-28 lg:pb-8">
          {renderActiveScreen()}
        </main>
      </div>

      {/* Modals */}
      <ProfileModal />
      <SettingsModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
