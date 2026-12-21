import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { signAdminToken, COOKIE_NAME } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminHash = process.env.ADMIN_PASSWORD_HASH;

    if (!adminEmail || !adminHash) {
      return NextResponse.json(
        { error: 'Credenciales de servidor no configuradas' },
        { status: 500 }
      );
    }

    const isEmailValid = email?.trim().toLowerCase() === adminEmail.trim().toLowerCase();
    const isPasswordValid = await bcrypt.compare(password || '', adminHash);

    if (!isEmailValid || !isPasswordValid) {
      return NextResponse.json({ error: 'Acceso denegado: credenciales inválidas' }, { status: 401 });
    }

    const token = await signAdminToken(adminEmail);
    const response = NextResponse.json({ authenticated: true });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Error interno de autenticación' }, { status: 500 });
  }
}
