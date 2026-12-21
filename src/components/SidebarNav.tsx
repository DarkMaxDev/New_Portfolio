'use client';

import { UserCheck } from 'lucide-react';
import { CategoryData } from '@/types/portfolio';
import { DynamicIcon } from './DynamicIcon';

interface SidebarNavProps {
  categories: CategoryData[];
  projectCounts: Record<string, number>;
  activeTab: 'profile' | string;
  onSelectTab: (tab: 'profile' | string) => void;
  avatarUrl?: string;
}

export function SidebarNav({
  categories,
  projectCounts,
  activeTab,
  onSelectTab,
  avatarUrl,
}: SidebarNavProps) {
  const isProfileActive = activeTab === 'profile';

  return (
    <aside className="relative z-30 flex w-24 shrink-0 flex-col items-center border-r border-zinc-800/80 bg-[#08080A]/90 py-6 backdrop-blur-xl">
      <div className="group relative flex items-center justify-center">
        {isProfileActive && (
          <span className="absolute -left-6 h-10 w-1.5 rounded-r-full bg-zinc-200 shadow-[0_0_12px_rgba(228,228,231,0.5)]" />
        )}

        <button
          onClick={() => onSelectTab('profile')}
          aria-label="Perfil y Sobre Mí"
          className={`relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border transition-all duration-300 ${
            isProfileActive
              ? 'scale-105 border-zinc-300 bg-zinc-800 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
              : 'border-zinc-800 bg-zinc-900/60 text-zinc-500 hover:scale-105 hover:border-zinc-600 hover:bg-zinc-800/80 hover:text-zinc-200'
          }`}
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Avatar de perfil"
              className="h-full w-full object-cover"
            />
          ) : (
            <UserCheck className="h-7 w-7" />
          )}
        </button>

        <div className="pointer-events-none absolute left-[76px] z-50 translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
          <div className="relative w-64 rounded-xl border border-zinc-700 bg-[#0C0C0E]/95 px-4 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-zinc-700 bg-[#0C0C0E]" />
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Perfil Principal
            </p>
            <p className="mt-0.5 text-sm font-medium text-zinc-100">
              Bio, Experiencia & Skills
            </p>
          </div>
        </div>
      </div>

      <div className="my-5 h-px w-10 bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

      <nav className="flex flex-1 flex-col items-center gap-4">
        {categories.map((cat) => {
          const isActive = activeTab === cat._id;
          const count = projectCounts[cat._id] || 0;

          return (
            <div key={cat._id} className="group relative flex items-center justify-center">
              {isActive && (
                <span className="absolute -left-6 h-10 w-1.5 rounded-r-full bg-zinc-200 shadow-[0_0_12px_rgba(228,228,231,0.5)]" />
              )}

              <button
                onClick={() => onSelectTab(cat._id)}
                aria-label={cat.name}
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? 'scale-105 border-zinc-300 bg-zinc-800 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-500 hover:scale-105 hover:border-zinc-600 hover:bg-zinc-800/80 hover:text-zinc-200'
                }`}
              >
                <DynamicIcon name={cat.iconName} className="h-7 w-7" />
              </button>

              <div className="pointer-events-none absolute left-[76px] z-50 translate-x-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                <div className="relative w-72 rounded-xl border border-zinc-700 bg-[#0C0C0E]/95 px-4 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                  <span className="absolute -left-1.5 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-zinc-700 bg-[#0C0C0E]" />
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-zinc-100">{cat.name}</p>
                    <span className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold text-zinc-300">
                      {count} {count === 1 ? 'Proyecto' : 'Proyectos'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{cat.subtitle}</p>
                </div>
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}