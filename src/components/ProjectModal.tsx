'use client';

import { useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  History,
  Layers,
  AppWindow,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { ProjectData } from '@/types/portfolio';
import { LaunchMode } from './ProjectView';

interface ProjectModalProps {
  project: ProjectData | null;
  initialMode?: LaunchMode;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialMode = 'embedded',
  onClose,
}: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'iframe' | 'details'>(
    project?.demoUrl && initialMode === 'embedded' ? 'iframe' : 'details'
  );

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-20 backdrop-blur-md">
      <div className="relative flex h-[80vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-[#0C0C0E] shadow-[0_25px_90px_rgba(0,0,0,0.98)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-[#060608] px-6 py-3.5">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-200 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            <h2 className="text-base font-extrabold text-zinc-100">{project.title}</h2>
            <span className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 font-mono text-xs font-bold text-zinc-300">
              {project.version}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <div className="mr-2 flex rounded-xl border border-zinc-800 bg-zinc-900 p-1">
                <button
                  onClick={() => setViewMode('iframe')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    viewMode === 'iframe'
                      ? 'bg-zinc-200 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <AppWindow className="h-3.5 w-3.5" />
                  Ventana Reducida
                </button>
                <button
                  onClick={() => setViewMode('details')}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    viewMode === 'details'
                      ? 'bg-zinc-200 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Ficha Técnica
                </button>
              </div>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl bg-zinc-200 px-4 py-2 text-xs font-black text-zinc-950 transition hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Abrir en Navegador
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-zinc-200 transition hover:bg-zinc-800"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}

            <button
              onClick={onClose}
              className="ml-1 rounded-xl border border-zinc-700 bg-zinc-900 p-2 text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {viewMode === 'iframe' && project.demoUrl ? (
          <div className="relative flex flex-1 flex-col bg-black">
            <div className="flex items-center justify-between border-b border-zinc-800 bg-[#0C0C0E] px-6 py-2 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5 text-zinc-300" />
                Ejecutando instancia embebida: <code className="text-zinc-200">{project.demoUrl}</code>
              </span>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-200 hover:underline"
              >
                ¿No carga? Abrir en pestaña externa →
              </a>
            </div>
            <iframe
              src={project.demoUrl}
              title={project.title}
              className="h-full w-full flex-1 border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        ) : (
          <div className="flex-1 space-y-6 overflow-y-auto p-7">
            <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-zinc-800">
              <img
                src={project.bannerUrl}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0E] via-transparent to-transparent" />
            </div>

            <p className="text-base leading-relaxed text-zinc-300">{project.fullDescription}</p>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
                <Layers className="h-4 w-4" /> Tecnologías Implementadas
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.changelogs.length > 0 && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
                  <History className="h-4 w-4" /> Historial de Versiones
                </h3>
                <div className="space-y-2">
                  {project.changelogs.map((log, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-sm"
                    >
                      <span className="text-zinc-200">
                        <strong className="font-mono text-white">{log.version}:</strong>{' '}
                        {log.note}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{log.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}