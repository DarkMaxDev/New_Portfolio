'use client';

import { useState } from 'react';
import {
  FileDown,
  Mail,
  Check,
  MapPin,
  GraduationCap,
  Cpu,
  ShieldCheck,
  User,
  Briefcase,
  AppWindow,
  ExternalLink,
  X,
  FileText,
} from 'lucide-react';
import { ProfileData } from '@/types/portfolio';

interface ProfileViewProps {
  profile: ProfileData | null;
}

export function ProfileView({ profile }: ProfileViewProps) {
  const [copied, setCopied] = useState(false);
  const [cvMode, setCvMode] = useState<'embedded' | 'browser'>('embedded');
  const [showCvModal, setShowCvModal] = useState(false);

  if (!profile) {
    return (
      <div className="flex h-full items-center justify-center p-10 text-zinc-500">
        Cargando Perfil...
      </div>
    );
  }

  const handleCopyEmail = () => {
    if (!profile.email) return;
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const getEmbeddablePdfUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('drive.google.com') && url.includes('/view')) {
      return url.replace('/view', '/preview');
    }
    return url;
  };

  const handleOpenCv = () => {
    if (!profile.cvUrl) return;
    if (cvMode === 'browser') {
      window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
    } else {
      setShowCvModal(true);
    }
  };

  return (
    <>
      <div className="flex h-full flex-col justify-between overflow-y-auto p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0C0C0E]/90 p-8 backdrop-blur-xl lg:col-span-7">
            <div>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-zinc-500 bg-black shadow-[0_0_25px_rgba(255,255,255,0.08)]">
                  {profile.avatarUrl ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-400">
                      <User className="h-12 w-12" />
                    </div>
                  )}
                  <span className="absolute bottom-1.5 right-1.5 h-3 w-3 rounded-full border-2 border-[#0C0C0E] bg-zinc-200" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3.5 py-1 text-xs font-bold tracking-wider text-zinc-200">
                      <ShieldCheck className="h-4 w-4 text-zinc-300" />
                      {profile.availability}
                    </span>
                    {profile.location && (
                      <span className="inline-flex items-center gap-1.5 text-sm text-zinc-400">
                        <MapPin className="h-4 w-4 text-zinc-300" />
                        {profile.location}
                      </span>
                    )}
                  </div>

                  <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
                    {profile.fullName}
                  </h1>
                  <p className="mt-1 text-lg font-semibold text-zinc-400">
                    {profile.roleTitle}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-zinc-300 lg:text-lg">
                {profile.bio}
              </p>
            </div>

            {profile.experience && profile.experience.length > 0 && (
              <div className="mt-8 border-t border-zinc-800 pt-6">
                <div className="mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-widest text-zinc-300">
                  <Briefcase className="h-5 w-5 text-zinc-400" />
                  Experiencia Profesional
                </div>

                <div className="space-y-4">
                  {profile.experience.map((exp, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-white">{exp.role}</h3>
                          <p className="text-sm font-semibold text-zinc-400">{exp.company}</p>
                        </div>
                        <span className="rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-1 font-mono text-xs font-semibold text-zinc-300">
                          {exp.period}
                        </span>
                      </div>

                      {exp.activities && exp.activities.length > 0 && (
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-300">
                          {exp.activities.map((act, i) => (
                            <li key={i}>{act}</li>
                          ))}
                        </ul>
                      )}

                      {exp.skills && exp.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-3">
                          {exp.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="rounded-md border border-zinc-800 bg-black/60 px-2.5 py-1 text-xs font-medium text-zinc-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-zinc-800 pt-6">
              <div className="mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-widest text-zinc-300">
                <GraduationCap className="h-5 w-5 text-zinc-400" />
                Formación Académica
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {profile.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-300">{edu.period}</span>
                      <span className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white">{edu.degree}</h3>
                    <p className="mt-0.5 text-sm text-zinc-400">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl border border-zinc-800 bg-[#0C0C0E]/90 p-8 backdrop-blur-xl lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5 text-sm font-bold uppercase tracking-widest text-zinc-300">
              <Cpu className="h-5 w-5 text-zinc-400" />
              Arsenal Tecnológico & Skills
            </div>

            <div className="space-y-5">
              {profile.skills.map((group, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4"
                >
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-sm font-medium text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-end gap-4">
          {profile.email && (
            <button
              onClick={handleCopyEmail}
              className="flex h-14 items-center gap-3 rounded-2xl border border-zinc-800 bg-[#0C0C0E] px-6 text-sm font-bold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5 text-zinc-100" />
                  <span>¡Correo copiado! ({profile.email})</span>
                </>
              ) : (
                <>
                  <Mail className="h-5 w-5 text-zinc-400" />
                  <span>COPIAR CORREO // {profile.email}</span>
                </>
              )}
            </button>
          )}

          {profile.cvUrl && (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Vista del CV
                </label>
                <div className="flex h-14 items-center rounded-2xl border border-zinc-800 bg-[#0C0C0E] p-1">
                  <button
                    type="button"
                    onClick={() => setCvMode('embedded')}
                    className={`flex h-full items-center gap-2 rounded-xl px-3.5 text-xs font-bold transition ${
                      cvMode === 'embedded'
                        ? 'bg-zinc-800 text-white shadow-inner'
                        : 'text-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    <AppWindow className="h-4 w-4" />
                    Ventana Reducida
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvMode('browser')}
                    className={`flex h-full items-center gap-2 rounded-xl px-3.5 text-xs font-bold transition ${
                      cvMode === 'browser'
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
                type="button"
                onClick={handleOpenCv}
                className="flex h-14 items-center gap-3 rounded-2xl border border-zinc-300/80 bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-300 px-8 text-base font-black text-zinc-950 shadow-[0_0_25px_rgba(255,255,255,0.12)] transition hover:scale-[1.02]"
              >
                <FileDown className="h-5 w-5" />
                <div className="text-left">
                  <span className="block text-sm font-black leading-tight">
                    {cvMode === 'embedded' ? 'VER CV (PDF)' : 'ABRIR CV (PDF)'}
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-widest opacity-70">
                    {cvMode === 'embedded' ? 'Vista en Portafolio' : 'Nueva Pestaña'}
                  </span>
                </div>
              </button>
            </>
          )}
        </div>
      </div>

      {showCvModal && profile.cvUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-20 backdrop-blur-md">
          <div className="relative flex h-[80vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-[#0C0C0E] shadow-[0_25px_90px_rgba(0,0,0,0.98)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-[#060608] px-6 py-3.5">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-zinc-300" />
                <h2 className="text-base font-extrabold text-zinc-100">
                  Curriculum Vitae — {profile.fullName}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-xl bg-zinc-200 px-4 py-2 text-xs font-black text-zinc-950 transition hover:bg-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Abrir / Descargar en Navegador
                </a>

                <button
                  onClick={() => setShowCvModal(false)}
                  className="rounded-xl border border-zinc-700 bg-zinc-900 p-2 text-zinc-300 transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-950">
              <iframe
                src={getEmbeddablePdfUrl(profile.cvUrl)}
                title={`CV de ${profile.fullName}`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}