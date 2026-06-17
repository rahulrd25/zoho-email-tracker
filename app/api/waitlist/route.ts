import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import crypto from 'crypto';

export const runtime = 'nodejs';

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_COMPANY_LENGTH = 200;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRequestCounts = new Map<string, { count: number; resetAt: number }>();

const getClientIp = (request: Request): string => {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const real = request.headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
};

const isRateLimited = (ip: string): boolean => {
  const now = Date.now();
  const entry = ipRequestCounts.get(ip);

  if (!entry || now > entry.resetAt) {
    ipRequestCounts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  return false;
};

const isValidEmail = (email: string): boolean => {
  if (email.length > MAX_EMAIL_LENGTH) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
};

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429, headers: { 'Retry-After': '60' } }
    );
  }

  try {
    const body = await request.json();
    const { name, email, company, company_size } = body;

    if (
      !name ||
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      name.length > MAX_NAME_LENGTH
    ) {
      return NextResponse.json(
        { error: `Please enter a valid name (2-${MAX_NAME_LENGTH} characters).` },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    if (
      !company ||
      typeof company !== 'string' ||
      company.trim().length < 1 ||
      company.length > MAX_COMPANY_LENGTH
    ) {
      return NextResponse.json(
        { error: `Company name must be 1-${MAX_COMPANY_LENGTH} characters.` },
        { status: 400 }
      );
    }

    const allowedSizes = ['1-5', '6-20', '21-100', '100+'];
    if (!company_size || typeof company_size !== 'string' || !allowedSizes.includes(company_size)) {
      return NextResponse.json(
        { error: 'Please select a valid company size.' },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const created_at = new Date().toISOString();
    const normalizedEmail = email.trim().toLowerCase();

    const { error } = await supabase
      .from('waitlist')
      .insert([
        {
          id,
          name: name.trim(),
          email: normalizedEmail,
          company: company.trim(),
          company_size,
          created_at,
        },
      ]);

    if (error) {
      if (error.code === '23505') {
        return NextResponse.json(
          { error: 'This email is already registered on our waitlist.' },
          { status: 409 }
        );
      }
      console.error('Supabase insertion error:', error);
      return NextResponse.json(
        { error: 'Failed to join waitlist. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error('Waitlist API unexpected error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
