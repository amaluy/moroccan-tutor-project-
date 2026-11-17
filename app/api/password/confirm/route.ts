import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const hashCode = (email: string, code: string) =>
  crypto
    .createHash('sha256')
    .update(`${email}:${code}:${process.env.PASSWORD_RESET_SECRET}`)
    .digest('hex');

const MAX_ATTEMPTS = 5;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const code = String(body.code || '').trim();
    const password = String(body.password || '');

    if (!email || !/^\d{6}$/.test(code)) {
      return NextResponse.json({ error: 'Code invalide ou expiré.' }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: 'Le mot de passe doit contenir au moins 8 caractères.' }, { status: 400 });
    }

    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false } }
    );

    const { data: row } = await admin
      .from('password_resets')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    const invalid = NextResponse.json({ error: 'Code invalide ou expiré.' }, { status: 400 });

    if (!row || new Date(row.expires_at).getTime() < Date.now()) return invalid;

    if (row.attempts >= MAX_ATTEMPTS) {
      await admin.from('password_resets').delete().eq('email', email);
      return NextResponse.json({ error: 'Trop de tentatives. Demandez un nouveau code.' }, { status: 429 });
    }

    await admin.from('password_resets').update({ attempts: row.attempts + 1 }).eq('email', email);

    const a = Buffer.from(hashCode(email, code));
    const b = Buffer.from(row.code_hash);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return invalid;

    const { error } = await admin
      .from('professors')
      .update({ password })
      .ilike('email', email);

    if (error) {
      console.error('password/confirm :', error);
      return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }

    await admin.from('password_resets').delete().eq('email', email);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('password/confirm :', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}