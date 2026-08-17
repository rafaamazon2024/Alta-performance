import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NavigationTab } from '../../types';
import {
  Sun,
  BookOpen,
  Mic,
  BrainCircuit,
  CheckSquare,
  FolderKanban,
  Activity,
  CalendarCheck,
  Bot,
  User,
  Settings,
  MoreHorizontal,
  X,
  ChevronRight,
  ChevronLeft,
  PanelLeftClose,
  PanelLeftOpen,
  Flame,
  Target,
  LogOut
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const { activeTab, setActiveTab, setIsProfileOpen, setIsSettingsOpen, user, goal90Days, logout, isSidebarCollapsed, toggleSidebarCollapse } = useApp();
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const mainNavItems: { id: NavigationTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'today', label: 'Hoje', icon: Sun },
    { id: 'study', label: 'Estudo', icon: BookOpen },
    { id: 'communication', label: 'Prática', icon: Mic },
    { id: 'review', label: 'Revisão', icon: BrainCircuit },
  ];

  const secondaryNavItems: { id: NavigationTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
    { id: 'ai_assistant', label: 'Assistente IA', icon: Bot, badge: 'Novo' },
    { id: 'habits', label: 'Hábitos', icon: CheckSquare },
    { id: 'projects', label: 'Projetos', icon: FolderKanban },
    { id: 'health', label: 'Saúde & Corpo', icon: Activity },
    { id: 'weekly_review', label: 'Revisão Semanal', icon: CalendarCheck, badge: 'Semana 30' },
  ];

  const handleSelectTab = (tab: NavigationTab) => {
    setActiveTab(tab);
    setIsMoreMenuOpen(false);
  };

  return (
    <>
      {/* DESKTOP SIDEBAR NAVIGATION */}
      <aside
        className={`hidden lg:flex flex-col ${
          isSidebarCollapsed ? 'w-20 p-2.5' : 'w-64 p-4'
        } bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 fixed left-0 top-0 bottom-0 z-40 justify-between select-none transition-all duration-300`}
      >
        {/* Logo Brand Header & Toggle */}
        <div
          className={`flex items-center ${
            isSidebarCollapsed ? 'justify-center py-3' : 'justify-between px-2 py-3'
          } mb-2 border-b border-slate-100 dark:border-slate-800 shrink-0`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center text-orange-500 font-extrabold text-xl shadow-md border border-slate-800 dark:border-slate-700 shrink-0">
              AP
            </div>
            {!isSidebarCollapsed && (
              <div className="overflow-hidden">
                <h2 className="font-bold text-slate-900 dark:text-slate-100 text-base tracking-tight truncate">Alta Performance</h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate block">Ciclo de Aprendizado</span>
              </div>
            )}
          </div>
          
          <button
            onClick={toggleSidebarCollapse}
            title={isSidebarCollapsed ? "Expandir Menu Lateral" : "Recolher Menu Lateral"}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-5 h-5 text-orange-600 dark:text-orange-500" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Scrollable Navigation Area */}
        <div className="flex-1 min-h-0 overflow-y-auto space-y-4 py-2 pr-1">
          {/* 90 Days Goal Widget in Sidebar */}
          {isSidebarCollapsed ? (
            <div
              title={`Meta 90 Dias: "${goal90Days.title}" (${goal90Days.progressPercentage}%)`}
              onClick={() => handleSelectTab('projects')}
              className="p-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white border border-slate-800 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
            >
              <Target className="w-4 h-4 text-orange-400 mb-0.5" />
              <span className="text-[10px] font-bold text-orange-400">{goal90Days.progressPercentage}%</span>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-slate-900 dark:bg-slate-800 text-white border border-slate-800 dark:border-slate-700 shadow-sm">
              <div className="flex items-center justify-between text-xs text-orange-400 font-semibold mb-1">
                <span className="flex items-center gap-1"><Target className="w-3.5 h-3.5" /> Meta 90 Dias</span>
                <span>{goal90Days.progressPercentage}%</span>
              </div>
              <p className="text-xs font-semibold line-clamp-2 mb-2 text-slate-200 dark:text-slate-300">
                "{goal90Days.title}"
              </p>
              <div className="w-full bg-slate-800 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-orange-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${goal90Days.progressPercentage}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Primary Menu Links */}
          <div className="space-y-1">
            {!isSidebarCollapsed && (
              <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Menu Principal
              </div>
            )}
            {mainNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  title={item.label}
                  className={`w-full flex items-center ${
                    isSidebarCollapsed ? 'justify-center px-2 py-3' : 'gap-3 px-3 py-2.5'
                  } rounded-xl font-medium text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-sm dark:border dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-orange-400' : 'text-slate-500 dark:text-slate-400'}`} />
                  {!isSidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>

          {/* Secondary Menu Links */}
          <div className="space-y-1">
            {!isSidebarCollapsed && (
              <div className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Acompanhamento
              </div>
            )}
            {secondaryNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  title={item.label}
                  className={`w-full flex items-center ${
                    isSidebarCollapsed ? 'justify-center px-2 py-3' : 'justify-between px-3 py-2.5'
                  } rounded-xl font-medium text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 dark:bg-slate-800 text-white shadow-sm dark:border dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
                    <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-orange-400' : 'text-slate-500 dark:text-slate-400'}`} />
                    {!isSidebarCollapsed && <span>{item.label}</span>}
                  </div>
                  {!isSidebarCollapsed && item.badge && (
                    <span className="text-[10px] font-bold bg-orange-100 dark:bg-orange-950/80 text-orange-700 dark:text-orange-400 border border-transparent dark:border-orange-800/60 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* User Card at bottom of sidebar */}
        <div className={`pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center shrink-0 ${isSidebarCollapsed ? 'flex-col gap-2' : 'justify-between'}`}>
          <button
            onClick={() => setIsProfileOpen(true)}
            title={user.name}
            className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-2.5'} text-left hover:opacity-80 transition-opacity cursor-pointer`}
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-9 h-9 rounded-full object-cover border border-slate-300 dark:border-slate-700 shrink-0"
            />
            {!isSidebarCollapsed && (
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{user.name}</div>
                <div className="text-[11px] text-orange-600 dark:text-orange-400 font-semibold flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-500 fill-orange-500" /> {user.currentStreak} dias streak
                </div>
              </div>
            )}
          </button>
          
          <div className={`flex items-center ${isSidebarCollapsed ? 'flex-col gap-1' : 'gap-1'}`}>
            <button
              onClick={() => setIsSettingsOpen(true)}
              title="Configurações"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={logout}
              title="Sair / Fechar App"
              className="p-2 rounded-lg text-red-500 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/90 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around lg:hidden shadow-lg select-none pb-[calc(0.375rem+env(safe-area-inset-bottom))]">
        {mainNavItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl min-w-[56px] transition-all cursor-pointer ${
                isActive
                  ? 'text-slate-900 dark:text-white font-bold scale-105'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${isActive ? 'bg-orange-500 text-white shadow-xs' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] mt-1 leading-none ${isActive ? 'font-black text-slate-900 dark:text-white' : 'font-medium text-slate-500 dark:text-slate-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* "Mais" Menu Button */}
        <button
          onClick={() => setIsMoreMenuOpen(true)}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl min-w-[56px] transition-all cursor-pointer ${
            isMoreMenuOpen || secondaryNavItems.some(i => i.id === activeTab)
              ? 'text-orange-600 dark:text-orange-400 font-bold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <div className={`p-1.5 rounded-xl transition-colors ${secondaryNavItems.some(i => i.id === activeTab) ? 'bg-orange-500 text-white shadow-xs' : ''}`}>
            <MoreHorizontal className="w-5 h-5" />
          </div>
          <span className={`text-[10px] mt-1 leading-none ${secondaryNavItems.some(i => i.id === activeTab) ? 'font-black text-orange-600 dark:text-orange-400' : 'font-medium text-slate-500 dark:text-slate-400'}`}>
            Mais
          </span>
        </button>
      </nav>

      {/* MOBILE "MAIS" DRAWER MODAL */}
      {isMoreMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end lg:hidden animate-fade-in">
          <div
            className="fixed inset-0"
            onClick={() => setIsMoreMenuOpen(false)}
          />
          <div className="relative bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-t-3xl p-5 border-t border-slate-200 dark:border-slate-800 shadow-2xl z-10 max-h-[85vh] overflow-y-auto pb-8">
            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-3" />
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-slate-900 dark:border-slate-700"
                />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm leading-tight">{user.name}</h3>
                  <div className="text-[11px] text-orange-600 dark:text-orange-400 font-semibold flex items-center gap-1">
                    <Flame className="w-3 h-3 text-orange-500 fill-orange-500" /> {user.currentStreak} dias streak
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsMoreMenuOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 mb-6">
              <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Navegação Adicional
              </div>
              {secondaryNavItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectTab(item.id)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${isActive ? 'bg-slate-800 dark:bg-slate-700 text-orange-400' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-2xs'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-sm">{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="text-xs font-bold bg-orange-500 text-white px-2.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-slate-400' : 'text-slate-400'}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  setIsProfileOpen(true);
                  setIsMoreMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <span>Perfil</span>
              </button>
              <button
                onClick={() => {
                  setIsSettingsOpen(true);
                  setIsMoreMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <span>Config.</span>
              </button>
              <button
                onClick={() => {
                  logout();
                  setIsMoreMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-100 dark:hover:bg-red-950/70 cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-red-500" />
                <span>Sair</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
