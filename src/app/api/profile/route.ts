import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Profile } from '@/models/Profile';
import { verifyAdminSession } from '@/lib/auth';

export async function GET() {
  await connectDB();
  const profile = await Profile.findOne().lean();
  return NextResponse.json(profile);
}

export async function PUT(req: Request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ error: 'Sesión expirada. Vuelve a iniciar sesión.' }, { status: 401 });
  }

  try {
    await connectDB();
    const body = await req.json();

    const { _id, createdAt, updatedAt, __v, ...cleanData } = body;

    const existing = await Profile.findOne();

    if (existing) {
      await Profile.updateOne({ _id: existing._id }, { $set: cleanData });
      const updated = await Profile.findById(existing._id).lean();
      return NextResponse.json(updated);
    } else {
      const created = await Profile.create(cleanData);
      return NextResponse.json(created);
    }
  } catch (err) {
    console.error('Error guardando perfil:', err);
    return NextResponse.json({ error: 'Error al guardar en MongoDB' }, { status: 500 });
  }
}