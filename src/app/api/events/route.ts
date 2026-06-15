import { NextResponse } from 'next/server';
import { fetchUPAIEvents, STATIC_FALLBACK_EVENTS } from '@/lib/rsvp-events';

/**
 * Cache this route with ISR — Next.js re-fetches at most once every 60 seconds.
 * Changes made in the RSVP admin panel will be reflected on this site within 60s.
 */
export const revalidate = 60;

export async function GET() {
  try {
    const events = await fetchUPAIEvents();
    return NextResponse.json({ events, source: 'rsvp' });
  } catch (error) {
    // RSVP Supabase unreachable — serve the static fallback silently.
    console.error('[api/events] RSVP fetch failed, serving static fallback:', error);
    return NextResponse.json({ events: STATIC_FALLBACK_EVENTS, source: 'static' });
  }
}
