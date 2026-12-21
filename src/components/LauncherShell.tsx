'use client';

import { useState, useMemo } from 'react';
import {
  Github,
  Linkedin,
  Lock,
  ShieldCheck,
  Minus,
  Square,
  X,
  Terminal,
} from 'lucide-react';
import { ProfileData, CategoryData, ProjectData } from '@/types/portfolio';
import { SidebarNav } from './SidebarNav';
import { ProjectView, LaunchMode } from './ProjectView';
import { ProfileView } from './ProfileView';
import { ProjectModal } from './ProjectModal';
import { LoginModal } from './LoginModal';
import { AdminPanelModal } from './AdminPanelModal';

interface LauncherShellProps {
  initialProfile: ProfileData | null;
  initialCategories: CategoryData[];
  initialProjects: ProjectData[];
  initialIsAdmin: boolean;
}

export function LauncherShell({
  initialProfile,
  initialCategories,
  initialProjects,
  initialIsAdmin,
}: LauncherShellProps) {
  const [profile, setProfile] = useState<ProfileData | null>(initialProfile);
  const [categories, setCategories] = useState<CategoryData[]>(initialCategories);
  const [projects, setProjects] = useState<ProjectData[]>(initialProjects);
  const [isAdmin, setIsAdmin] = useState<boolean>(initialIsAdmin);

  const [activeTab, setActiveTab] = useState<'profile' | string>(
    initialCategories[0]?._id || 'profile'
  );
  const [launchedProject, setLaunchedProject] = useState<{
    project: ProjectData;
    mode: LaunchMode;
  } | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const refreshAllData = async () => {
    const [profRes, catRes, projRes] = await Promise.all([
      fetch('/api/profile'),
      fetch('/api/categories'),
      fetch('/api/projects'),
    ]);
    if (profRes.ok) setProfile(await profRes.json());
    if (catRes.ok) setCategories(await catRes.json());
    if (projRes.ok) setProjects(await projRes.json());
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsAdmin(false);
    setShowAdminPanel(false);
  };

  const activeCategory = useMemo(
    () => categories.find((c) => c._id === activeTab),
    [categories, activeTab]
  );

  const categoryProjects = useMemo(
    () => projects.filter((p) => p.categoryId === activeTab),
    [projects, activeTab]
  );

  const projectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of projects) {
      counts[p.categoryId] = (counts[p.categoryId] || 0) + 1;
    }
    return counts;
  }, [projects]);

  const currentBackground =
    activeTab === 'profile'
      ? profile?.profileBackgroundUrl
      : activeCategory?.backgroundUrl;

  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-[#030304] p-2 sm:p-4">
      <div className="relative flex h-[94vh] w-[96vw] flex-col overflow-hidden rounded-3xl border border-zinc-800/80 bg-[#08080A] shadow-[0_25px_90px_rgba(0,0,0,0.98)]">
        {currentBackground && (
          <img
            key={currentBackground}
            src={currentBackground}
            alt="Launcher Background"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 grayscale transition-opacity duration-700"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/90 to-[#08080A]/65" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/80" />

        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-zinc-800/80 bg-[#08080A]/90 px-7 backdrop-blur-xl">
          <div className="flex items-center gap-3.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base font-black tracking-wider text-zinc-100">
                PORTAFOLIO DarkMaxDev
              </span>
              <span className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-0.5 font-mono text-xs text-zinc-400">
                v2.0.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {profile?.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800/70 hover:text-zinc-100"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800/70 hover:text-zinc-100"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}

            <button
              onClick={() => (isAdmin ? setShowAdminPanel(true) : setShowLogin(true))}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold tracking-wider transition ${
                isAdmin
                  ? 'border-zinc-500 bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                  : 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100'
              }`}
            >
              {isAdmin ? (
                <>
                  <ShieldCheck className="h-4 w-4 text-zinc-200" />
                  <span>MODO ADMIN</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  <span>SOLO VISITANTES</span>
                </>
              )}
            </button>

            <div className="ml-2 hidden items-center gap-2 border-l border-zinc-800 pl-4 text-zinc-600 sm:flex">
              <Minus className="h-4 w-4" />
              <Square className="h-3.5 w-3.5" />
              <X className="h-4 w-4" />
            </div>
          </div>
        </header>

        <div className="relative z-20 flex flex-1 overflow-hidden">
          <SidebarNav
            categories={categories}
            projectCounts={projectCounts}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            avatarUrl={profile?.avatarUrl}
          />

          <main className="flex-1 overflow-hidden">
            {activeTab === 'profile' ? (
              <ProfileView profile={profile} />
            ) : activeCategory ? (
              <ProjectView
                category={activeCategory}
                projects={categoryProjects}
                onLaunchProject={(project, mode) => setLaunchedProject({ project, mode })}
              />
            ) : (
              <ProfileView profile={profile} />
            )}
          </main>
        </div>
      </div>

      <ProjectModal
        key={launchedProject ? `${launchedProject.project._id}-${launchedProject.mode}` : 'closed'}
        project={launchedProject?.project || null}
        initialMode={launchedProject?.mode || 'embedded'}
        onClose={() => setLaunchedProject(null)}
      />

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={() => {
          setIsAdmin(true);
          setShowLogin(false);
          setShowAdminPanel(true);
        }}
      />

      <AdminPanelModal
        isOpen={showAdminPanel}
        onClose={() => setShowAdminPanel(false)}
        onLogout={handleLogout}
        onDataUpdated={refreshAllData}
        profile={profile}
        categories={categories}
        projects={projects}
      />
    </div>
  );
}