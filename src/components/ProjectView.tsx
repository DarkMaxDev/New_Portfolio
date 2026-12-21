'use client';

import { useState, useEffect } from 'react';
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Layers,
  History,
  FileText,
  Sparkles,
  ChevronDown,
  AppWindow,
  ExternalLink,
} from 'lucide-react';
import { CategoryData, ProjectData } from '@/types/portfolio';

export type LaunchMode = 'embedded' | 'browser';

interface ProjectViewProps {
  category: CategoryData;
  projects: ProjectData[];
  onLaunchProject: (project: ProjectData, mode: LaunchMode) => void;
}

export function ProjectView({ category, projects, onLaunchProject }: ProjectViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [detailTab, setDetailTab] = useState<'summary' | 'stack' | 'changelogs'>('summary');
  const [launchMode, setLaunchMode] = useState<LaunchMode>('embedded');
  const [isLaunching, setIsLaunching] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
    setDetailTab('summary');
    setIsLaunching(false);
    setProgress(0);
  }, [category._id]);

  const activeProject = projects[selectedIndex];

  const handleLaunchClick = () => {
    if (!activeProject || isLaunching) return;

    setIsLaunching(true);
    setProgress(15);

    const step1 = setTimeout(() => setProgress(58), 300);
    const step2 = setTimeout(() => setProgress(92), 750);
    const step3 = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLaunching(false);
        setProgress(0);
        if (launchMode === 'browser' && activeProject.demoUrl) {
          window.open(activeProject.demoUrl, '_blank', 'noopener,noreferrer');
        } else {
          onLaunchProject(activeProject, launchMode);
        }
      }, 200);
    }, 1150);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
    };
  };

  if (projects.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-12 text-center">
        <div className="rounded-2xl border border-zinc-800 bg-[#0C0C0E]/90 p-10 backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-zinc-400">
            {category.name}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-zinc-100">Sin proyectos registrados aún</h2>
          <p className="mt-2 max-w-md text-base text-zinc-500">
            Estoy esperando a que registres algunos proyectos en esta categoría.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-8 lg:p-10">
      <div className="grid max-w-5xl flex-1 grid-rows-[1.35fr_1fr] gap-6 overflow-hidden">
        <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#0C0C0E] shadow-2xl">
          <img
            src={activeProject.bannerUrl}
            alt={activeProject.title}
            className="h-full w-full object-cover object-center opacity-65 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/95 via-[#08080A]/45 to-transparent" />

          <div className="absolute left-7 right-7 top-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-600 bg-zinc-900/85 px-3.5 py-1 text-xs font-bold tracking-wider text-zinc-200 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-zinc-300" />
                {activeProject.status}
              </span>
              <span className="rounded-full border border-zinc-800 bg-black/70 px-3 py-1 font-mono text-xs text-zinc-400">
                {activeProject.version}
              </span>
            </div>

            {projects.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setSelectedIndex((prev) => (prev - 1 + projects.length) % projects.length)
                  }
                  className="rounded-lg border border-zinc-700 bg-black/70 p-2 text-zinc-300 transition hover:border-zinc-400 hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % projects.length)}
                  className="rounded-lg border border-zinc-700 bg-black/70 p-2 text-zinc-300 transition hover:border-zinc-400 hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                {category.name}
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
                {activeProject.title}
              </h1>
              <p className="mt-2.5 line-clamp-2 text-base leading-relaxed text-zinc-300">
                {activeProject.shortDescription}
              </p>
            </div>

            {projects.length > 1 && (
              <div className="flex items-center gap-2 pb-1">
                {projects.map((p, idx) => (
                  <button
                    key={p._id}
                    onClick={() => setSelectedIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === selectedIndex
                        ? 'w-8 bg-zinc-200 shadow-[0_0_10px_rgba(228,228,231,0.6)]'
                        : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#0C0C0E]/90 backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-zinc-800 px-6 pt-3">
            <button
              onClick={() => setDetailTab('summary')}
              className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
                detailTab === 'summary'
                  ? 'border-zinc-200 text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <FileText className="h-4 w-4" />
              Resumen Técnico
            </button>
            <button
              onClick={() => setDetailTab('stack')}
              className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
                detailTab === 'stack'
                  ? 'border-zinc-200 text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <Layers className="h-4 w-4" />
              Stack Tecnológico ({activeProject.techStack.length})
            </button>
            <button
              onClick={() => setDetailTab('changelogs')}
              className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
                detailTab === 'changelogs'
                  ? 'border-zinc-200 text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <History className="h-4 w-4" />
              Changelogs ({activeProject.changelogs.length})
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {detailTab === 'summary' && (
              <p className="text-base leading-relaxed text-zinc-300">
                {activeProject.fullDescription}
              </p>
            )}

            {detailTab === 'stack' && (
              <div className="flex flex-wrap gap-3">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-zinc-700/80 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {detailTab === 'changelogs' && (
              <div className="space-y-3">
                {activeProject.changelogs.length === 0 ? (
                  <p className="text-sm text-zinc-500">Sin registros de versión.</p>
                ) : (
                  activeProject.changelogs.map((log, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/60 px-4 py-3"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold text-zinc-200">
                          {log.version}
                        </span>
                        <p className="mt-0.5 text-sm text-zinc-300">{log.note}</p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-zinc-500">{log.date}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-end gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Instancia Seleccionada
          </label>
          <div className="relative">
            <select
              value={selectedIndex}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
              className="w-64 appearance-none rounded-xl border border-zinc-800 bg-[#0C0C0E] px-4 py-3.5 pr-10 text-sm font-semibold text-zinc-100 outline-none transition focus:border-zinc-500"
            >
              {projects.map((proj, idx) => (
                <option key={proj._id} value={idx}>
                  {proj.title} ({proj.version})
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Modo de Ejecución
          </label>
          <div className="flex h-[50px] items-center rounded-xl border border-zinc-800 bg-[#0C0C0E] p-1">
            <button
              type="button"
              onClick={() => setLaunchMode('embedded')}
              className={`flex h-full items-center gap-2 rounded-lg px-3.5 text-xs font-bold transition ${
                launchMode === 'embedded'
                  ? 'bg-zinc-800 text-white shadow-inner'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <AppWindow className="h-4 w-4" />
              Ventana Reducida
            </button>
            <button
              type="button"
              onClick={() => setLaunchMode('browser')}
              disabled={!activeProject.demoUrl}
              title={
                !activeProject.demoUrl
                  ? 'Este proyecto no tiene enlace web externo configurado'
                  : 'Abrir directamente en pestaña nueva del navegador'
              }
              className={`flex h-full items-center gap-2 rounded-lg px-3.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                launchMode === 'browser'
                  ? 'bg-zinc-800 text-white shadow-inner'
                  : 'text-zinc-500 hover:text-zinc-200'
              }`}
            >
              <ExternalLink className="h-4 w-4" />
              En Navegador
            </button>
          </div>
        </div>

        <button
          onClick={handleLaunchClick}
          disabled={isLaunching}
          className="relative h-16 min-w-[280px] overflow-hidden rounded-2xl border border-zinc-300/80 bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 px-8 text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.12)] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.22)] active:scale-[0.99] disabled:cursor-wait"
        >
          {isLaunching ? (
            <div className="flex flex-col items-start justify-center">
              <div className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider">
                <span>
                  {launchMode === 'browser' ? 'Abriendo en navegador...' : 'Cargando ventana...'}
                </span>
                <span>{progress}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-950/20">
                <div
                  className="h-full bg-zinc-950 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Play className="h-6 w-6 fill-zinc-950" />
              <div className="text-left">
                <span className="block text-base font-black tracking-wide">EJECUTAR PROYECTO</span>
                <span className="block text-[11px] font-bold uppercase tracking-widest opacity-70">
                  {launchMode === 'embedded'
                    ? 'Vista en Portafolio'
                    : 'Nueva Pestaña Navegador'}
                </span>
              </div>
            </div>
          )}
        </button>
      </div>
    </div>
  );
}