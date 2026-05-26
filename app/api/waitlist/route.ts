import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { ok: false, error: 'That email looks off.' },
      { status: 400 },
    );
  }

  console.log(
    JSON.stringify({
      event: 'waitlist_signup',
      email,
      ts: new Date().toISOString(),
      ua: req.headers.get('user-agent') ?? null,
      ref: req.headers.get('referer') ?? null,
    }),
  );

  return NextResponse.json({ ok: true });
}
