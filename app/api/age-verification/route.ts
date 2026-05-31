import { NextResponse } from 'next/server';
import { AGE_VERIFICATION_COOKIE, AGE_VERIFICATION_MAX_AGE_SEC } from '@/lib/age-verification';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(AGE_VERIFICATION_COOKIE, '1', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: AGE_VERIFICATION_MAX_AGE_SEC,
  });
  return response;
}
