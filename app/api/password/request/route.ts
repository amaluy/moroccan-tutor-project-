import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const hashCode = (email: string, code: string) =>
  crypto
    .createHash('sha256')
    .update(`${email}:${code}:${process.env.PASSWORD_RESET_SECRET}`)
    .digest('hex');

export async function POST(request: Request) {
  try {
    const { email } = await request.json();
    const clean = String(email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) {
      return NextResponse.json({ error: 'E-mail invalide' }, { status: 400 });
    }

    const missing = [
      'NEXT_PUBLIC_SUPABASE_URL',
      'SUPABASE_SERVICE_ROLE_KEY',
      'PASSWORD_RESET_SECRET',
      'GMAIL_SCRIPT_URL',
      'GMAIL_SCRIPT_SECRET',
    ].filter((k) => !process.env[k]);
    if (missing.length) {
      console.error('password/request : variables manquantes ->', missing.join(', '));
      return NextResponse.json({ error: 'Configuration serveur incomplète' }, { status: 500 });
    }

    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false } }
    );

    // Réponse identique que le compte existe ou non (pas de fuite d'information)
    const ok = NextResponse.json({ success: true });

    const { data: prof } = await admin
      .from('professors')
      .select('id')
      .ilike('email', clean)
      .maybeSingle();
    if (!prof) return ok;

    // Anti-spam : 1 code par minute
    const { data: existing } = await admin
      .from('password_resets')
      .select('last_sent_at')
      .eq('email', clean)
      .maybeSingle();
    if (existing && Date.now() - new Date(existing.last_sent_at).getTime() < 60_000) {
      return ok;
    }

    const code = String(crypto.randomInt(100000, 1000000));
    const now = new Date();

    const { error: upsertError } = await admin.from('password_resets').upsert({
      email: clean,
      code_hash: hashCode(clean, code),
      expires_at: new Date(now.getTime() + 10 * 60_000).toISOString(),
      attempts: 0,
      last_sent_at: now.toISOString(),
    });
    if (upsertError) {
      console.error('password/request : table password_resets ->', upsertError.message);
      return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
    }

    const res = await fetch(process.env.GMAIL_SCRIPT_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: process.env.GMAIL_SCRIPT_SECRET,
        to: clean,
        subject: `${code} est votre code de vérification ProfMaroc`,
        html: `
          <div style="font-family:sans-serif;max-width:420px;margin:auto;padding:24px;color:#0f172a">
            <h2 style="margin:0 0 8px">Code de vérification</h2>
            <p style="color:#475569;margin:0 0 20px">Utilisez ce code pour réinitialiser votre mot de passe. Il expire dans 10 minutes.</p>
            <div style="font-size:34px;font-weight:800;letter-spacing:10px;background:#fff4ef;border-radius:14px;padding:18px;text-align:center;color:#dc3b18">${code}</div>
            <p style="color:#94a3b8;font-size:12px;margin-top:20px">Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail.</p>
          </div>`,
      }),
    });

    const result = await res.json();
    if (!res.ok || result.error) {
      console.error('password/request : Gmail Script ->', result.error || res.status);
      return NextResponse.json({ error: 'Envoi impossible' }, { status: 500 });
    }

    return ok;
  } catch (err) {
    console.error('password/request :', err);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}