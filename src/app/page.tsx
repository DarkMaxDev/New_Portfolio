import { connectDB } from '@/lib/mongodb';
import { Profile } from '@/models/Profile';
import { Category } from '@/models/Category';
import { Project } from '@/models/Project';
import { verifyAdminSession } from '@/lib/auth';
import { LauncherShell } from '@/components/LauncherShell';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  await connectDB();

  const [profileDoc, categoryDocs, projectDocs, isAdmin] = await Promise.all([
    Profile.findOne().lean(),
    Category.find().sort({ order: 1, createdAt: 1 }).lean(),
    Project.find().sort({ createdAt: -1 }).lean(),
    verifyAdminSession(),
  ]);

  const serializedProfile = profileDoc ? JSON.parse(JSON.stringify(profileDoc)) : null;
  const serializedCategories = JSON.parse(JSON.stringify(categoryDocs));
  const serializedProjects = JSON.parse(JSON.stringify(projectDocs));

  return (
    <LauncherShell
      initialProfile={serializedProfile}
      initialCategories={serializedCategories}
      initialProjects={serializedProjects}
      initialIsAdmin={isAdmin}
    />
  );
}
