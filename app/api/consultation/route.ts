import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  company: z.string().optional(),
  service: z.string().optional(),
  budget: z.string().optional(),
  notes: z.string().optional(),
  message: z.string().optional(),
  source: z.string().default('website'),
  timestamp: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid data', details: result.error.flatten() }, { status: 400 });
    }

    const data = {
      ...result.data,
      page_url: req.headers.get('referer') || '',
      utm_source: new URL(req.url).searchParams.get('utm_source') || '',
      utm_medium: new URL(req.url).searchParams.get('utm_medium') || '',
      utm_campaign: new URL(req.url).searchParams.get('utm_campaign') || '',
      timestamp: result.data.timestamp || new Date().toISOString(),
    };

    // TODO: Save to database (Supabase / PostgreSQL)
    // TODO: Send notification via SendGrid/Resend
    // TODO: Send WhatsApp notification via MSG91/Gupshup
    console.log('New consultation request:', data);

    return NextResponse.json({ success: true, message: 'Request received. We will contact you within 24 hours.' });
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
