export interface EducationItem {
  _id?: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
}

export interface SkillGroup {
  _id?: string;
  category: string;
  items: string[];
}

export interface ExperienceItem {
  _id?: string;
  role: string;
  company: string;
  period: string;
  activities: string[];
  skills: string[];
}
export interface ProfileData {
  _id?: string;
  avatarUrl?: string;
  fullName: string;
  roleTitle: string;
  bio: string;
  location: string;
  availability: string;
  cvUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  profileBackgroundUrl: string;
}

export interface CategoryData {
  _id: string;
  name: string;
  slug: string;
  subtitle: string;
  iconName: string;
  backgroundUrl: string;
  order: number;
}

export interface ChangelogEntry {
  _id?: string;
  version: string;
  date: string;
  note: string;
}

export type ProjectStatus = 'DESTACADO' | 'EN DESARROLLO' | 'COMPLETADO';

export interface ProjectData {
  _id: string;
  categoryId: string;
  title: string;
  version: string;
  status: ProjectStatus;
  shortDescription: string;
  fullDescription: string;
  bannerUrl: string;
  techStack: string[];
  demoUrl?: string;
  repoUrl?: string;
  changelogs: ChangelogEntry[];
}
