import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { Project } from '@/models/Project';
import { verifyAdminSession } from '@/lib/auth';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }
  const { id } = await params;
  await connectDB();
  const body = await req.json();
  const updated = await Category.findByIdAndUpdate(id, body, { new: true }).lean();
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }
  const { id } = await params;
  await connectDB();
  await Project.deleteMany({ categoryId: id });
  await Category.findByIdAndDelete(id);
  return NextResponse.json({ deleted: true });
}
