import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, Bell, Settings, User, LogOut, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export const Header: React.FC = () => {
  const { user, setIsProfileOpen, setIsSettingsOpen, activeTab, logout, isSidebarCollapsed, toggleSidebarCollapse } = useApp();

  const getTabTitle = () => {
    switch (activeTab) {
      case 'today': return 'Hoje • Dashboard';
      case 'study': return 'Caderno de Estudo';
      case 'communication': return 'Prática de Comunicação';
      case 'review': return 'Memorização & Revisão';
      case 'habits': return 'Gestão de Hábitos';
      case 'projects': return 'Projetos Estratégicos';
      case 'health': return 'Saúde & Performance';
      case 'weekly_review': return 'Revisão Semanal';
      case 'profile': return 'Perfil do Usuário';
      case 'settings': return 'Configurações';
      default: return 'Alta Performance';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 py-2.5 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        
        {/* App Branding & Current Screen Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Desktop Sidebar Collapse Toggle */}
          <button
            onClick={toggleSidebarCollapse}
            title={isSidebarCollapsed ? "Expandir Menu Lateral" : "Recolher Menu Lateral"}
            className="hidden lg:flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors border border-slate-200/80 cursor-pointer shrink-0"
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-5 h-5 text-orange-600" />
            ) : (
              <PanelLeftClose className="w-5 h-5" />
            )}
          </button>

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900 flex items-center justify-center text-orange-500 font-bold text-base sm:text-lg shadow-sm border border-slate-800 shrink-0">
            AP
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-semibold tracking-wider uppercase text-orange-600 block sm:hidden leading-none mb-0.5">
              Alta Performance
            </span>
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 leading-tight truncate">
              {getTabTitle()}
            </h1>
          </div>
        </div>

        {/* Right Section: Streak Counter, Profile, Settings */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Streak Counter */}
          <div className="flex items-center gap-1 bg-orange-50 text-orange-700 border border-orange-200/80 px-2 py-1 sm:px-2.5 rounded-full text-xs font-bold shadow-2xs">
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span className="text-[11px] sm:text-xs">{user.currentStreak}d</span>
          </div>

          {/* Quick Notification Bell */}
          <button
            title="Notificações"
            className="p-1.5 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors relative cursor-pointer"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500"></span>
          </button>

          {/* Settings Button (Desktop/Tablet) */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            title="Configurações"
            className="hidden sm:flex p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Settings className="w-5 h-5" />
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={() => setIsProfileOpen(true)}
            title="Perfil do Usuário"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-slate-900 group-hover:border-orange-500 transition-colors"
            />
          </button>

          {/* LogOut Button (Desktop/Tablet) */}
          <button
            onClick={logout}
            title="Sair / Fechar App"
            className="hidden sm:flex p-2 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-all cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
};
