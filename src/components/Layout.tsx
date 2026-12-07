import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BookOpen, LayoutGrid, MessageSquare, Trophy, User } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MODULES } from '../data/modules';
import { AuthModal } from './AuthModal';
import { BadgeUnlockModal } from './BadgeUnlockModal';
import { LevelUpModal } from './LevelUpModal';
import { PseudonymModal } from './PseudonymModal';
import { ToastStack } from './ToastStack';

const NAV_ITEMS = [
  { to: '/', label: 'Hub', end: true, icon: LayoutGrid },
  { to: MODULES[0]?.route ?? '/amdpdle', label: 'Module', end: false, icon: BookOpen },
  { to: '/leaderboard', label: 'Rangliste', end: false, icon: Trophy },
  { to: '/feedback', label: 'Feedback', end: false, icon: MessageSquare },
  { to: '/profil', label: 'Profil', end: false, icon: User },
];

const MODULE_PATHS = MODULES.map((m) => m.route);

export function Layout({ children }: { children: React.ReactNode }) {
  const { profile, setAuthModalOpen } = usePlatform();
  const location = useLocation();
  const isModuleRoute = MODULE_PATHS.includes(location.pathname);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand Lockup (Psi-Tile Mark + Wordmark) */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-7 w-7 shrink-0"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="30" height="30" rx="8" fill="#004377" />
              <rect x="1" y="1" width="30" height="28" rx="8" fill="#005A9C" />
              <path
                d="M16 7.5V22.5M9.5 10C9.5 15.6 12.1 18 16 18C19.9 18 22.5 15.6 22.5 10"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Psychdle</span>
          </Link>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label="Hauptnavigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const activeOverride = item.label === 'Module' && isModuleRoute;
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => {
                    const active = isActive || activeOverride;
                    return `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'font-semibold text-[#005A9C] after:absolute after:inset-x-0 after:-bottom-[17px] after:h-0.5 after:bg-[#005A9C]'
                        : 'hover:text-slate-900'
                    }`;
                  }}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {profile.isGuest ? (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="min-h-[40px] rounded-lg bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap shrink-0"
              >
                Anmelden
              </button>
            ) : (
              <Link
                to="/profil"
                className="flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span className="max-w-[110px] truncate">{profile.displayName}</span>
                <span className="font-mono-num text-[#005A9C]">Lv.{profile.level}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={isModuleRoute ? 'flex-1 pb-16 md:pb-0' : 'flex-1 pb-24 md:pb-12'}>
        {children}
      </main>

      {/* Quiet Footer (hidden on full-screen module iframe routes to maximize viewport) */}
      {!isModuleRoute ? (
        <footer className="hidden border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500 md:block">
          Psychdle Hub · Prüfungsvorbereitung Angewandte Psychologie (ZHAW VZ25) · AMDPdle · ICDdle · KVTdle · FREUDdle
        </footer>
      ) : null}

      {/* Mobile Bottom Tab Bar (Thumb Zone, >= 44px hitboxes, compact 56px height) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-5 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const activeOverride = item.label === 'Module' && isModuleRoute;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const active = isActive || activeOverride;
                  return `flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    active ? 'font-semibold text-[#005A9C]' : 'text-slate-500'
                  }`;
                }}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <AuthModal />
      <PseudonymModal />
      <LevelUpModal />
      <BadgeUnlockModal />
      <ToastStack />
    </div>
  );
}
