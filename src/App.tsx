import React from 'react';
import { GeneralBridgeProvider, useGeneralBridge } from './integration/GeneralBridge';
import { AppProvider, useApp } from './context/AppContext';
import { RadioProvider } from './context/RadioContext';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { LegacyHomeScreen } from './components/screens/LegacyHomeScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { StudyScreen } from './components/screens/StudyScreen';
import { CommunicationScreen } from './components/screens/CommunicationScreen';
import { StudyPracticeScreen } from './components/screens/StudyPracticeScreen';
import { HabitsScreen } from './components/screens/HabitsScreen';
import { ProjectsScreen } from './components/screens/ProjectsScreen';
import { HealthScreen } from './components/screens/HealthScreen';
import { WeeklyReviewScreen } from './components/screens/WeeklyReviewScreen';
import { AIAssistantScreen } from './components/screens/AIAssistantScreen';
import { ProfileModal } from './components/modals/ProfileModal';
import { SettingsModal } from './components/modals/SettingsModal';
import { LoginScreen } from './components/screens/LoginScreen';
import { FloatingRadioBar } from './components/radio/FloatingRadioBar';
import { RadioModal } from './components/radio/RadioModal';
import { PwaStatusBanner } from './components/common/PwaStatusBanner';

function MainLayout() {
  const { activeTab, isAuthenticated, isSidebarCollapsed, storageError } = useApp();
  const bridge=useGeneralBridge();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'legacy_home': return <LegacyHomeScreen />;
      case 'today':
        return <HomeScreen />;
      case 'study':
        return <StudyScreen />;
      case 'communication':
        return <StudyPracticeScreen key="communication" mode="communication" />;
      case 'review':
        return <StudyPracticeScreen key="review" mode="review" />;
      case 'habits':
        return <HabitsScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'health':
        return <HealthScreen />;
      case 'weekly_review':
        return <WeeklyReviewScreen />;
      case 'ai_assistant':
        return <AIAssistantScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-orange-500 selection:text-white transition-colors duration-200">
      {/* PWA & Offline Status Alerts */}
      <PwaStatusBanner />

      {/* Sidebar & Bottom Navigation */}
      <Navigation />

      {/* Main Content Area (offset on desktop for the left sidebar) */}
      <div className={`${isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'} flex flex-col min-h-screen transition-all duration-300`}>
        <Header />

        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-28 lg:pb-8">
          {storageError && <div role="alert" className="mb-3 rounded-xl p-3 bg-red-100 text-red-800">{storageError}</div>}
          {bridge.state!=='standalone'&&activeTab!=='today'&&<div role="status" className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-sm"><span>General Valente · {bridge.state==='saved'?'Resumo salvo na conta':bridge.state==='saving'?'Enviando indicadores…':bridge.state==='error'?'Envio não confirmado':bridge.state==='connecting'?'Conectando…':'Conectado'}</span>{bridge.state!=='connecting'&&<button disabled={bridge.state==='saving'||!bridge.available} className="text-orange-600 font-bold disabled:opacity-40" onClick={bridge.send}>Sincronizar resumo</button>}</div>}
          {renderActiveScreen()}
        </main>
      </div>

      {/* Radio Widgets & Modals */}
      <FloatingRadioBar />
      <RadioModal />

      {/* Modals */}
      <ProfileModal />
      <SettingsModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <GeneralBridgeProvider><RadioProvider>
        <MainLayout />
      </RadioProvider></GeneralBridgeProvider>
    </AppProvider>
  );
}

