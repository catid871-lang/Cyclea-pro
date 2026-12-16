import { useState, type ReactNode } from 'react';
import { BookOpen, CalendarHeart, Settings, ShieldCheck } from 'lucide-react';
import { useOnboarding } from '../../context/OnboardingContext';
import { getCycleaDict } from '../../design/i18n';
import type { MainTabId } from '../../types/app';
import { CycleaMark } from '../ui/CycleaMark';
import { GlassCard } from '../ui/GlassCard';
import { MadovaEmblem } from '../ui/MadovaEmblem';
import { PrivacySheet } from '../ui/PrivacySheet';
import { ThemeModeSelector } from '../ui/ThemeModeSelector';

interface MainAppShellProps {
  children: ReactNode;
}

const TAB_ORDER: MainTabId[] = ['ce_mois', 'madova', 'lecon', 'parametres'];

export function MainAppShell({ children }: MainAppShellProps) {
  const { activeTab, setActiveTab, user, language } = useOnboarding();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const dict = getCycleaDict(language);

  const renderTabIcon = (tab: MainTabId, active: boolean) => {
    const iconColor = active
      ? 'text-[#20212B]'
      : 'text-[#20212B] dark:text-[#F8F7FC]';

    if (tab === 'madova') {
      return <MadovaEmblem size={20} />;
    }
    if (tab === 'ce_mois') {
      return <CalendarHeart className={`h-5 w-5 opacity-100 ${iconColor}`} aria-hidden="true" />;
    }
    if (tab === 'lecon') {
      return <BookOpen className={`h-5 w-5 opacity-100 ${iconColor}`} aria-hidden="true" />;
    }
    return <Settings className={`h-5 w-5 opacity-100 ${iconColor}`} aria-hidden="true" />;
  };

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip flex flex-col">
      {/* Compact Sticky Top Bar (56px) */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 cyclea-header-bar"
        />

        <div className="relative z-10 flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F7FC] border border-[#B9DDF2] shrink-0">
            <CycleaMark size={24} />
          </span>
          <span className="font-editorial text-2xl font-bold tracking-tight text-[#20212B] dark:text-[#F8F7FC] whitespace-nowrap">
            CYCLEA
          </span>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            aria-label={dict.common.privacy}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl bg-[#EAF4FC] border border-[#B9DDF2] text-xs font-semibold text-[#20212B] hover:bg-[#DCEAF7] transition-colors cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5 opacity-100" aria-hidden="true" />
            <span>{dict.common.privacy}</span>
          </button>
          <ThemeModeSelector compact />
        </div>
      </header>

      {/* Main Content Grid: Mobile stacked (with bottom pad for tab bar) + Desktop Sidebar + Workspace */}
      <div
        className={`flex-1 w-full max-w-7xl mx-auto ${
          activeTab === 'madova'
            ? 'px-2 sm:px-5 lg:px-8 pt-2 pb-[4.5rem] lg:py-4'
            : 'px-4 sm:px-6 lg:px-10 pt-5 pb-24 lg:py-8'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Side Navigation Rail */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-20">
            <GlassCard variant="smoked" className="p-5 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#3B6488] dark:text-[#B9DDF2]">
                  {user?.firstName ? `${user.firstName} · CYCLEA` : 'CYCLEA'}
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#20212B] dark:text-[#F8F7FC] leading-tight">
                  {dict.tabs[activeTab]}
                </h2>
                <p className="mt-0.5 text-xs text-[#4C5066] dark:text-[#DCE2EC]">
                  {dict.tabSubtitles[activeTab]}
                </p>
              </div>

              <nav aria-label="Navigation principale" className="space-y-1.5">
                {TAB_ORDER.map((tab) => {
                  const selected = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      aria-current={selected ? 'page' : undefined}
                      className={`w-full min-h-[50px] px-3.5 rounded-2xl flex items-center gap-3 text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] text-[#20212B] border border-[#FFFFFF]/90 shadow-sm'
                          : 'text-[#20212B] dark:text-[#F8F7FC] hover:bg-[#F8F7FC]/55 dark:hover:bg-[#F8F7FC]/12'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          selected
                            ? 'bg-[#F8F7FC] border border-[#FFFFFF]'
                            : tab === 'madova'
                            ? 'bg-[#EFEAF9] border border-[#D9C9F0]'
                            : 'bg-[#EAF4FC] border border-[#B9DDF2]'
                        }`}
                      >
                        {renderTabIcon(tab, selected)}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold truncate">
                          {dict.tabs[tab]}
                        </span>
                        <span
                          className={`block text-[11.5px] truncate ${
                            selected
                              ? 'text-[#20212B]/80'
                              : 'text-[#4C5066] dark:text-[#DCE2EC]'
                          }`}
                        >
                          {dict.tabSubtitles[tab]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-[#FFFFFF]/65 dark:border-[#F8F7FC]/14 text-[11.5px] leading-relaxed text-[#4C5066] dark:text-[#DCE2EC]">
                {dict.common.nonMedicalNote}
              </div>
            </GlassCard>
          </aside>

          {/* Active Tab Viewport */}
          <main className="lg:col-span-9 min-w-0">{children}</main>
        </div>
      </div>

      {/* Mobile Fixed Bottom Tab Bar (64px) — stays under 15% aggregate sticky height */}
      <nav
        aria-label="Onglets mobiles"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 px-2"
      >
        {/* Separated glass layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#F8F7FC]/82 dark:bg-[#111322]/84 backdrop-blur-2xl border-t border-[#FFFFFF]/88 dark:border-[#F8F7FC]/20 shadow-[0_-10px_30px_-14px_rgba(32,33,43,0.18)]"
        />

        <div className="relative z-10 h-full max-w-lg mx-auto grid grid-cols-4 items-center gap-1">
          {TAB_ORDER.map((tab) => {
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                aria-current={selected ? 'page' : undefined}
                className="flex flex-col items-center justify-center min-h-[48px] rounded-2xl px-1 transition-transform active:scale-[0.96] cursor-pointer"
              >
                <span
                  className={`flex h-8 w-12 items-center justify-center rounded-xl transition-all ${
                    selected
                      ? 'bg-gradient-to-r from-[#B9DDF2] via-[#D9C9F0] to-[#F2C6DE] border border-[#FFFFFF] shadow-sm'
                      : 'bg-transparent'
                  }`}
                >
                  {renderTabIcon(tab, selected)}
                </span>
                <span
                  className={`mt-0.5 text-[11px] leading-none truncate max-w-full ${
                    selected
                      ? 'font-bold text-[#20212B] dark:text-[#F8F7FC]'
                      : 'font-medium text-[#4C5066] dark:text-[#DCE2EC]'
                  }`}
                >
                  {dict.tabs[tab]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <PrivacySheet open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
