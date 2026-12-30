'use client';

import { useState, useEffect } from 'react';
import {
  X,
  LogOut,
  UserCog,
  FolderKanban,
  Rocket,
  Plus,
  Trash2,
  Save,
  Edit3,
  User,
} from 'lucide-react';
import {
  ProfileData,
  CategoryData,
  ProjectData,
  ProjectStatus,
} from '@/types/portfolio';
import { AVAILABLE_ICON_NAMES } from './DynamicIcon';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  onDataUpdated: () => Promise<void>;
  profile: ProfileData | null;
  categories: CategoryData[];
  projects: ProjectData[];
}

interface ExperienceFormItem {
  role: string;
  company: string;
  period: string;
  activitiesText: string;
  skillsText: string;
}

interface SkillGroupFormItem {
  category: string;
  itemsText: string;
}

export function AdminPanelModal({
  isOpen,
  onClose,
  onLogout,
  onDataUpdated,
  profile,
  categories,
  projects,
}: AdminPanelModalProps) {
  const [tab, setTab] = useState<'profile' | 'categories' | 'projects'>('profile');
  const [saving, setSaving] = useState(false);

  const [profileForm, setProfileForm] = useState({
    avatarUrl: '',
    fullName: '',
    roleTitle: '',
    bio: '',
    location: '',
    availability: '',
    cvUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    email: '',
    profileBackgroundUrl: '',
    education: [] as ProfileData['education'],
    experience: [] as ExperienceFormItem[],
    skills: [] as SkillGroupFormItem[],
  });

  useEffect(() => {
    if (profile) {
      setProfileForm({
        avatarUrl: profile.avatarUrl || '',
        fullName: profile.fullName || '',
        roleTitle: profile.roleTitle || '',
        bio: profile.bio || '',
        location: profile.location || '',
        availability: profile.availability || '',
        cvUrl: profile.cvUrl || '',
        githubUrl: profile.githubUrl || '',
        linkedinUrl: profile.linkedinUrl || '',
        email: profile.email || '',
        profileBackgroundUrl: profile.profileBackgroundUrl || '',
        education: profile.education || [],
        experience: (profile.experience || []).map((exp) => ({
          role: exp.role || '',
          company: exp.company || '',
          period: exp.period || '',
          activitiesText: (exp.activities || []).join('\n'),
          skillsText: (exp.skills || []).join(', '),
        })),
        skills: (profile.skills || []).map((grp) => ({
          category: grp.category || '',
          itemsText: (grp.items || []).join(', '),
        })),
      });
    }
  }, [profile]);

  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState({
    name: '',
    subtitle: '',
    iconName: 'Globe',
    backgroundUrl: '',
    order: 1,
  });

  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projForm, setProjForm] = useState({
    categoryId: '',
    title: '',
    version: 'v1.0.0',
    status: 'COMPLETADO' as ProjectStatus,
    shortDescription: '',
    fullDescription: '',
    bannerUrl: '',
    techStackText: '',
    demoUrl: '',
    repoUrl: '',
    changelogs: [] as { version: string; date: string; note: string }[],
  });

  useEffect(() => {
    if (categories.length > 0 && !projForm.categoryId) {
      setProjForm((prev) => ({ ...prev, categoryId: categories[0]._id }));
    }
  }, [categories, projForm.categoryId]);

  if (!isOpen) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      avatarUrl: profileForm.avatarUrl,
      fullName: profileForm.fullName,
      roleTitle: profileForm.roleTitle,
      bio: profileForm.bio,
      location: profileForm.location,
      availability: profileForm.availability,
      cvUrl: profileForm.cvUrl,
      githubUrl: profileForm.githubUrl,
      linkedinUrl: profileForm.linkedinUrl,
      email: profileForm.email,
      profileBackgroundUrl: profileForm.profileBackgroundUrl,
      education: profileForm.education,
      experience: profileForm.experience.map((exp) => ({
        role: exp.role,
        company: exp.company,
        period: exp.period,
        activities: exp.activitiesText
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        skills: exp.skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      })),
      skills: profileForm.skills.map((grp) => ({
        category: grp.category,
        items: grp.itemsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      })),
    };

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(`Error: ${data.error || 'No se pudo guardar'}`);
      } else {
        await onDataUpdated();
        alert('¡Perfil y experiencias guardados correctamente!');
      }
    } catch {
      alert('Error de red al guardar el perfil.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const url = editingCatId ? `/api/categories/${editingCatId}` : '/api/categories';
    const method = editingCatId ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(catForm),
    });

    setEditingCatId(null);
    setCatForm({ name: '', subtitle: '', iconName: 'Globe', backgroundUrl: '', order: 1 });
    await onDataUpdated();
    setSaving(false);
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('¿Eliminar esta categoría y sus proyectos asociados?')) return;
    await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    await onDataUpdated();
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...projForm,
      techStack: projForm.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const url = editingProjId ? `/api/projects/${editingProjId}` : '/api/projects';
    const method = editingProjId ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setEditingProjId(null);
    setProjForm({
      categoryId: categories[0]?._id || '',
      title: '',
      version: 'v1.0.0',
      status: 'COMPLETADO',
      shortDescription: '',
      fullDescription: '',
      bannerUrl: '',
      techStackText: '',
      demoUrl: '',
      repoUrl: '',
      changelogs: [],
    });
    await onDataUpdated();
    setSaving(false);
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('¿Eliminar este proyecto?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    await onDataUpdated();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 pb-4 pt-16 sm:px-6 sm:pb-6 sm:pt-20 backdrop-blur-md">
      <div className="flex h-[82vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-700 bg-[#0A0A0C] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-black/60 px-7 py-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-200 shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            <h2 className="font-mono text-base font-bold uppercase tracking-wider text-zinc-100">
              PANEL ADMINISTRATIVO
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="flex items-center gap-2 rounded-xl border border-red-900/60 bg-red-950/40 px-4 py-2 text-xs font-bold text-red-300 transition hover:bg-red-900/40"
            >
              <LogOut className="h-4 w-4" /> Cerrar Sesión
            </button>
            <button
              onClick={onClose}
              className="rounded-xl border border-zinc-800 p-2 text-zinc-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-zinc-800 bg-zinc-950 px-7 pt-3">
          <button
            onClick={() => setTab('profile')}
            className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-bold transition ${
              tab === 'profile'
                ? 'border-zinc-200 text-white'
                : 'border-transparent text-zinc-500 hover:text-zinc-200'
            }`}
          >
            <UserCog className="h-4 w-4" />
            1. Perfil, Experiencia, Educación & Skills
          </button>
          <button
            onClick={() => setTab('categories')}
            className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-bold transition ${
              tab === 'categories'
                ? 'border-zinc-200 text-white'
                : 'border-transparent text-zinc-500 hover:text-zinc-200'
            }`}
          >
            <FolderKanban className="h-4 w-4" />
            2. Categorías ({categories.length})
          </button>
          <button
            onClick={() => setTab('projects')}
            className={`flex items-center gap-2 border-b-2 px-5 py-3 text-sm font-bold transition ${
              tab === 'projects'
                ? 'border-zinc-200 text-white'
                : 'border-transparent text-zinc-500 hover:text-zinc-200'
            }`}
          >
            <Rocket className="h-4 w-4" />
            3. Proyectos ({projects.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-7">
          {tab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-zinc-700 bg-black">
                  {profileForm.avatarUrl ? (
                    <img
                      src={profileForm.avatarUrl}
                      alt="Vista previa avatar"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-zinc-400" />
                  )}
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300">
                    URL Foto de Perfil / Avatar
                  </label>
                  <input
                    placeholder="https://... (enlace directo a tu foto de perfil)"
                    value={profileForm.avatarUrl}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, avatarUrl: e.target.value })
                    }
                    className="mt-2 w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-2.5 text-sm text-white outline-none focus:border-zinc-500"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  placeholder="Nombre Completo"
                  value={profileForm.fullName}
                  onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="Título / Rol Profesional"
                  value={profileForm.roleTitle}
                  onChange={(e) => setProfileForm({ ...profileForm, roleTitle: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="Ubicación"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="Estado de Disponibilidad"
                  value={profileForm.availability}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availability: e.target.value })
                  }
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="Correo de Contacto"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="URL del CV (PDF)"
                  value={profileForm.cvUrl}
                  onChange={(e) => setProfileForm({ ...profileForm, cvUrl: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="URL GitHub"
                  value={profileForm.githubUrl}
                  onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="URL LinkedIn"
                  value={profileForm.linkedinUrl}
                  onChange={(e) => setProfileForm({ ...profileForm, linkedinUrl: e.target.value })}
                  className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
              </div>

              <input
                placeholder="URL Imagen de Fondo del Perfil"
                value={profileForm.profileBackgroundUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, profileBackgroundUrl: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
              />

              <textarea
                rows={3}
                placeholder="Biografía / Presentación profesional"
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
              />

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase text-zinc-200">
                    Experiencia Profesional
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setProfileForm({
                        ...profileForm,
                        experience: [
                          ...profileForm.experience,
                          {
                            role: '',
                            company: '',
                            period: '',
                            activitiesText: '',
                            skillsText: '',
                          },
                        ],
                      })
                    }
                    className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:bg-zinc-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> Añadir Experiencia
                  </button>
                </div>

                <div className="space-y-4">
                  {profileForm.experience.map((exp, idx) => (
                    <div
                      key={idx}
                      className="space-y-2.5 rounded-xl border border-zinc-800 bg-black/50 p-4"
                    >
                      <div className="grid gap-2 md:grid-cols-[1fr_1fr_1fr_auto]">
                        <input
                          placeholder="Puesto / Rol (ej. Full-Stack Dev)"
                          value={exp.role}
                          onChange={(e) => {
                            const updated = [...profileForm.experience];
                            updated[idx] = { ...updated[idx], role: e.target.value };
                            setProfileForm({ ...profileForm, experience: updated });
                          }}
                          className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                        />
                        <input
                          placeholder="Empresa / Proyecto"
                          value={exp.company}
                          onChange={(e) => {
                            const updated = [...profileForm.experience];
                            updated[idx] = { ...updated[idx], company: e.target.value };
                            setProfileForm({ ...profileForm, experience: updated });
                          }}
                          className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                        />
                        <input
                          placeholder="Periodo (ej. Ene 2025 - Actual)"
                          value={exp.period}
                          onChange={(e) => {
                            const updated = [...profileForm.experience];
                            updated[idx] = { ...updated[idx], period: e.target.value };
                            setProfileForm({ ...profileForm, experience: updated });
                          }}
                          className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setProfileForm({
                              ...profileForm,
                              experience: profileForm.experience.filter((_, i) => i !== idx),
                            })
                          }
                          className="rounded-lg bg-red-950/60 px-3 py-2 text-red-300 hover:bg-red-900/60"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Actividades desarrolladas (escribe una actividad por línea)"
                        value={exp.activitiesText}
                        onChange={(e) => {
                          const updated = [...profileForm.experience];
                          updated[idx] = { ...updated[idx], activitiesText: e.target.value };
                          setProfileForm({ ...profileForm, experience: updated });
                        }}
                        className="w-full rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />

                      <input
                        placeholder="Skills utilizadas separadas por coma (React, Node.js, PostgreSQL)"
                        value={exp.skillsText}
                        onChange={(e) => {
                          const updated = [...profileForm.experience];
                          updated[idx] = { ...updated[idx], skillsText: e.target.value };
                          setProfileForm({ ...profileForm, experience: updated });
                        }}
                        className="w-full rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase text-zinc-200">Educación</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setProfileForm({
                        ...profileForm,
                        education: [
                          ...profileForm.education,
                          { institution: '', degree: '', period: '', status: 'Completado' },
                        ],
                      })
                    }
                    className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:bg-zinc-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> Añadir Formación
                  </button>
                </div>
                <div className="space-y-3">
                  {profileForm.education.map((edu, idx) => (
                    <div key={idx} className="grid gap-2 md:grid-cols-4">
                      <input
                        placeholder="Institución"
                        value={edu.institution}
                        onChange={(e) => {
                          const updated = [...profileForm.education];
                          updated[idx].institution = e.target.value;
                          setProfileForm({ ...profileForm, education: updated });
                        }}
                        className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                      <input
                        placeholder="Título / Carrera"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...profileForm.education];
                          updated[idx].degree = e.target.value;
                          setProfileForm({ ...profileForm, education: updated });
                        }}
                        className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                      <input
                        placeholder="Periodo (ej. 2022-2026)"
                        value={edu.period}
                        onChange={(e) => {
                          const updated = [...profileForm.education];
                          updated[idx].period = e.target.value;
                          setProfileForm({ ...profileForm, education: updated });
                        }}
                        className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                      <div className="flex gap-2">
                        <input
                          placeholder="Estado"
                          value={edu.status}
                          onChange={(e) => {
                            const updated = [...profileForm.education];
                            updated[idx].status = e.target.value;
                            setProfileForm({ ...profileForm, education: updated });
                          }}
                          className="w-full rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setProfileForm({
                              ...profileForm,
                              education: profileForm.education.filter((_, i) => i !== idx),
                            })
                          }
                          className="rounded-lg bg-red-950/60 px-2.5 text-red-300 hover:bg-red-900/60"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase text-zinc-200">Grupos de Skills</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setProfileForm({
                        ...profileForm,
                        skills: [...profileForm.skills, { category: 'Nueva Área', itemsText: '' }],
                      })
                    }
                    className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:bg-zinc-700"
                  >
                    <Plus className="h-3.5 w-3.5" /> Añadir Grupo
                  </button>
                </div>
                <div className="space-y-3">
                  {profileForm.skills.map((grp, idx) => (
                    <div key={idx} className="grid gap-2 md:grid-cols-[1fr_2fr_auto]">
                      <input
                        placeholder="Categoría (ej. Backend)"
                        value={grp.category}
                        onChange={(e) => {
                          const updated = [...profileForm.skills];
                          updated[idx] = { ...updated[idx], category: e.target.value };
                          setProfileForm({ ...profileForm, skills: updated });
                        }}
                        className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                      <input
                        placeholder="Skills separadas por coma (Node.js, Java, C#)"
                        value={grp.itemsText}
                        onChange={(e) => {
                          const updated = [...profileForm.skills];
                          updated[idx] = { ...updated[idx], itemsText: e.target.value };
                          setProfileForm({ ...profileForm, skills: updated });
                        }}
                        className="rounded-lg border border-zinc-800 bg-black/70 px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setProfileForm({
                            ...profileForm,
                            skills: profileForm.skills.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg bg-red-950/60 px-3 text-red-300 hover:bg-red-900/60"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-zinc-200 px-6 py-3 text-sm font-black text-zinc-950 transition hover:bg-white"
              >
                <Save className="h-4 w-4" />
                {saving ? 'GUARDANDO...' : 'GUARDAR PERFIL COMPLETO'}
              </button>
            </form>
          )}

          {tab === 'categories' && (
            <div className="grid gap-8 lg:grid-cols-2">
              <form
                onSubmit={handleSaveCategory}
                className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/30 p-6"
              >
                <h3 className="text-base font-bold text-zinc-100">
                  {editingCatId ? 'Editar Categoría' : 'Nueva Categoría'}
                </h3>
                <input
                  required
                  placeholder="Nombre (ej. Desarrollo Web Full-Stack)"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  required
                  placeholder="Subtítulo para Tooltip"
                  value={catForm.subtitle}
                  onChange={(e) => setCatForm({ ...catForm, subtitle: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={catForm.iconName}
                    onChange={(e) => setCatForm({ ...catForm, iconName: e.target.value })}
                    className="rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white"
                  >
                    {AVAILABLE_ICON_NAMES.map((icon) => (
                      <option key={icon} value={icon}>
                        Ícono: {icon}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Orden"
                    value={catForm.order}
                    onChange={(e) => setCatForm({ ...catForm, order: Number(e.target.value) })}
                    className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                  />
                </div>
                <input
                  required
                  placeholder="URL Imagen de Fondo"
                  value={catForm.backgroundUrl}
                  onChange={(e) => setCatForm({ ...catForm, backgroundUrl: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-zinc-200 px-6 py-3 text-sm font-black text-zinc-950 transition hover:bg-white"
                >
                  {editingCatId ? 'ACTUALIZAR CATEGORÍA' : 'CREAR CATEGORÍA'}
                </button>
              </form>

              <div className="space-y-3">
                {categories.map((cat) => (
                  <div
                    key={cat._id}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                  >
                    <div>
                      <p className="font-bold text-zinc-100">
                        #{cat.order} — {cat.name}
                      </p>
                      <p className="text-xs text-zinc-400">{cat.subtitle}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingCatId(cat._id);
                          setCatForm({
                            name: cat.name,
                            subtitle: cat.subtitle,
                            iconName: cat.iconName,
                            backgroundUrl: cat.backgroundUrl,
                            order: cat.order,
                          });
                        }}
                        className="rounded-lg bg-zinc-800 p-2 text-zinc-200 hover:bg-zinc-700"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat._id)}
                        className="rounded-lg bg-red-950/60 p-2 text-red-300 hover:bg-red-900/60"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="grid gap-8 lg:grid-cols-2">
              <form
                onSubmit={handleSaveProject}
                className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/30 p-6"
              >
                <h3 className="text-base font-bold text-zinc-100">
                  {editingProjId ? 'Editar Proyecto' : 'Nuevo Proyecto'}
                </h3>
                <select
                  required
                  value={projForm.categoryId}
                  onChange={(e) => setProjForm({ ...projForm, categoryId: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white"
                >
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      Categoría: {c.name}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-3 gap-3">
                  <input
                    required
                    placeholder="Título del proyecto"
                    value={projForm.title}
                    onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                    className="col-span-2 rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                  />
                  <input
                    placeholder="Versión (v1.0.0)"
                    value={projForm.version}
                    onChange={(e) => setProjForm({ ...projForm, version: e.target.value })}
                    className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                  />
                </div>
                <select
                  value={projForm.status}
                  onChange={(e) =>
                    setProjForm({ ...projForm, status: e.target.value as ProjectStatus })
                  }
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white"
                >
                  <option value="DESTACADO">DESTACADO</option>
                  <option value="EN DESARROLLO">EN DESARROLLO</option>
                  <option value="COMPLETADO">COMPLETADO</option>
                </select>
                <input
                  required
                  placeholder="URL Banner del Proyecto"
                  value={projForm.bannerUrl}
                  onChange={(e) => setProjForm({ ...projForm, bannerUrl: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  required
                  placeholder="Descripción corta (Banner)"
                  value={projForm.shortDescription}
                  onChange={(e) => setProjForm({ ...projForm, shortDescription: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Descripción técnica completa"
                  value={projForm.fullDescription}
                  onChange={(e) => setProjForm({ ...projForm, fullDescription: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <input
                  placeholder="Tech Stack separado por comas (React, Node.js, MongoDB)"
                  value={projForm.techStackText}
                  onChange={(e) => setProjForm({ ...projForm, techStackText: e.target.value })}
                  className="w-full rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="URL Demo Web (para Ventana Reducida / Navegador)"
                    value={projForm.demoUrl}
                    onChange={(e) => setProjForm({ ...projForm, demoUrl: e.target.value })}
                    className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                  />
                  <input
                    placeholder="URL Repositorio GitHub (opcional)"
                    value={projForm.repoUrl}
                    onChange={(e) => setProjForm({ ...projForm, repoUrl: e.target.value })}
                    className="rounded-xl border border-zinc-800 bg-black/70 px-4 py-3 text-sm text-white"
                  />
                  {/* Sección de Changelogs */}
                <div className="space-y-2 rounded-xl border border-zinc-800 bg-black/40 p-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>Changelogs</span>
                    <button
                      type="button"
                      onClick={() =>
                        setProjForm({
                          ...projForm,
                          changelogs: [
                            ...(projForm.changelogs || []),
                            { version: '', date: new Date().toISOString().slice(0, 10), note: '' },
                          ],
                        })
                      }
                      className="rounded-lg border border-zinc-700 px-2.5 py-1 text-xs text-zinc-200 transition hover:bg-zinc-800"
                    >
                      + Añadir
                    </button>
                  </div>

                  {(projForm.changelogs || []).map((c: any, i: number) => (
                    <div key={i} className="grid grid-cols-[80px_130px_1fr_auto] items-center gap-2">
                      <input
                        placeholder="v1.0"
                        value={c.version || ''}
                        onChange={(e) =>
                          setProjForm({
                            ...projForm,
                            changelogs: (projForm.changelogs || []).map((item: any, j: number) =>
                              j === i ? { ...item, version: e.target.value } : item
                            ),
                          })
                        }
                        className="rounded-lg border border-zinc-800 bg-black/70 px-2.5 py-2 text-xs text-white"
                      />
                      <input
                        type="date"
                        value={c.date ? c.date.slice(0, 10) : ''}
                        onChange={(e) =>
                          setProjForm({
                            ...projForm,
                            changelogs: (projForm.changelogs || []).map((item: any, j: number) =>
                              j === i ? { ...item, date: e.target.value } : item
                            ),
                          })
                        }
                        className="rounded-lg border border-zinc-800 bg-black/70 px-2.5 py-2 text-xs text-white"
                      />
                      <input
                        placeholder="Nota del cambio"
                        value={c.note || ''}
                        onChange={(e) =>
                          setProjForm({
                            ...projForm,
                            changelogs: (projForm.changelogs || []).map((item: any, j: number) =>
                              j === i ? { ...item, note: e.target.value } : item
                            ),
                          })
                        }
                        className="rounded-lg border border-zinc-800 bg-black/70 px-2.5 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setProjForm({
                            ...projForm,
                            changelogs: (projForm.changelogs || []).filter((_: any, j: number) => j !== i),
                          })
                        }
                        className="rounded-lg px-2 py-2 text-xs text-red-400 transition hover:bg-red-500/10"
                      >
                        Quitar
                      </button>
                    </div>
                  ))}
                </div>
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-zinc-200 px-6 py-3 text-sm font-black text-zinc-950 transition hover:bg-white"
                >
                  {editingProjId ? 'ACTUALIZAR PROYECTO' : 'PUBLICAR PROYECTO'}
                </button>
              </form>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div
                    key={p._id}
                    className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                  >
                    <div>
                      <p className="font-bold text-zinc-100">
                        {p.title} <span className="font-mono text-xs text-zinc-400">{p.version}</span>
                      </p>
                      <p className="text-xs text-zinc-500">{p.status}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingProjId(p._id);
                          setProjForm({
                            categoryId: p.categoryId,
                            title: p.title,
                            version: p.version,
                            status: p.status,
                            shortDescription: p.shortDescription,
                            fullDescription: p.fullDescription,
                            bannerUrl: p.bannerUrl,
                            techStackText: p.techStack.join(', '),
                            demoUrl: p.demoUrl || '',
                            repoUrl: p.repoUrl || '',
                            changelogs: p.changelogs || [],
                          });
                        }}
                        className="rounded-lg bg-zinc-800 p-2 text-zinc-200 hover:bg-zinc-700"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(p._id)}
                        className="rounded-lg bg-red-950/60 p-2 text-red-300 hover:bg-red-900/60"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}