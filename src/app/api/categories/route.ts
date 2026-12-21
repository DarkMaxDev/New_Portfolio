import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Category } from '@/models/Category';
import { verifyAdminSession } from '@/lib/auth';

export async function GET() {
  await connectDB();
  const categories = await Category.find().sort({ order: 1, createdAt: 1 }).lean();
  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }
  await connectDB();
  const body = await req.json();
  const slug =
    body.slug ||
    body.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

  const created = await Category.create({ ...body, slug });
  return NextResponse.json(created, { status: 201 });
}
