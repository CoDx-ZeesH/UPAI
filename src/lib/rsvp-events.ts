import { createClient } from '@supabase/supabase-js';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

/** Raw event shape from RSVP's Supabase `events` table (read-only subset). */
interface RSVPEvent {
  id: string;
  name: string;
  mode: 'In-person' | 'Online';
  venue: string;
  banner_url: string | null;
  start_time: string | null;
  end_time: string | null;
  slug: string | null;
}

/** Normalised UPAI event shape consumed by the Events page UI. */
export interface UPAIEvent {
  id: string;
  title: string;
  /** "10 Jan 2026" or "TBD" */
  date: string;
  /** "17 Jan 2026" if multi-day, else undefined */
  endDate?: string;
  location: string;
  /** "Kanpur" for in-person events, "Online" for online events */
  city: string;
  type: 'upcoming' | 'completed';
  category: 'city' | 'online';
  /** Full image URL — Supabase storage or Unsplash fallback */
  image: string;
  /** "January 2026" or "TBD" — used for grouping */
  month: string;
  year: number;
  /** completed + slug → KNP event-hosted URL; upcoming → RSVP registration site */
  link?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Static fallback — mirrors the 2 active events that were previously hardcoded.
// Served when the RSVP API is unreachable so the page never shows empty.
// ─────────────────────────────────────────────────────────────────────────────
export const STATIC_FALLBACK_EVENTS: UPAIEvent[] = [
  {
    id: 'jan-meetup-2026',
    title: 'January Meetup',
    date: '10 Jan 2026',
    location: 'CSJM University',
    city: 'Kanpur',
    type: 'completed',
    category: 'city',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80',
    month: 'January 2026',
    year: 2026,
    link: 'https://kanpurai.space/event-hosted/january-meetup',
  },
  {
    id: 'feb-meetup-2026',
    title: 'February Meetup',
    date: '15 Feb 2026',
    location: 'Kake di hatti, Kalyanpur',
    city: 'Kanpur',
    type: 'completed',
    category: 'city',
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=400&q=80',
    month: 'February 2026',
    year: 2026,
    link: 'https://kanpurai.space/event-hosted/february-meetup',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Default fallback images — cycled when an event has no banner_url
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULT_IMAGES: string[] = [
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=400&q=80',
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Formats a Date as "10 Jan 2026" (UPAI card style). */
function formatUPAIDate(d: Date): string {
  return d
    .toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .replace(',', '');
}

// ─────────────────────────────────────────────────────────────────────────────
// Normaliser: RSVP event → UPAI UI event
// ─────────────────────────────────────────────────────────────────────────────
export function normalizeToUPAIEvent(event: RSVPEvent, index: number): UPAIEvent {
  const now = new Date();
  const startTime = event.start_time ? new Date(event.start_time) : null;
  const endTime = event.end_time ? new Date(event.end_time) : null;

  // "completed" when the end time (or start time if no end) is in the past.
  const isPast = endTime ? endTime < now : startTime ? startTime < now : false;
  const type: 'upcoming' | 'completed' = isPast ? 'completed' : 'upcoming';

  const category: 'city' | 'online' = event.mode === 'Online' ? 'online' : 'city';
  // All in-person events are in Kanpur per current RSVP data.
  const city = event.mode === 'Online' ? 'Online' : 'Kanpur';
  const referenceTime = endTime ?? startTime;

  const date = startTime ? formatUPAIDate(startTime) : 'TBD';
  const endDate = endTime ? formatUPAIDate(endTime) : undefined;

  const month = referenceTime
    ? referenceTime.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'TBD';
  const year = referenceTime ? referenceTime.getFullYear() : new Date().getFullYear();

  const image = event.banner_url || DEFAULT_IMAGES[index % DEFAULT_IMAGES.length];

  // Completed events with a slug link to the KNP event-hosted detail page.
  // Upcoming events link to the RSVP registration site.
  let link: string | undefined;
  if (type === 'completed') {
    const hostedMonth = referenceTime
      ? referenceTime.toLocaleDateString('en-US', { month: 'long' }).toLowerCase()
      : undefined;
    if (hostedMonth) {
      link = `https://kanpurai.space/event-hosted/${hostedMonth}-meetup`;
    } else if (event.slug) {
      link = `https://kanpurai.space/event-hosted/${event.slug}`;
    }
  } else if (type === 'upcoming') {
    link = 'https://rsvp.kanpurai.space';
  }

  return {
    id: event.id,
    title: event.name,
    date,
    endDate,
    location: event.venue?.trim() || 'TBD',
    city,
    type,
    category,
    image,
    month,
    year,
    link,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Data fetcher (server-side only — env vars have no NEXT_PUBLIC_ prefix)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Fetches events from RSVP's Supabase instance and normalises them for UPAI.
 * Throws on Supabase error so the route handler can serve the static fallback.
 */
export async function fetchUPAIEvents(): Promise<UPAIEvent[]> {
  const supabaseUrl = process.env.RSVP_SUPABASE_URL;
  const supabaseAnonKey = process.env.RSVP_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn(
      '[rsvp-events] RSVP_SUPABASE_URL or RSVP_SUPABASE_ANON_KEY is missing. ' +
        'Returning static fallback.'
    );
    return STATIC_FALLBACK_EVENTS;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const { data, error } = await supabase
    .from('events')
    .select('id, name, mode, venue, banner_url, start_time, end_time, slug')
    .order('start_time', { ascending: false });

  if (error || !data) {
    throw new Error(
      `[rsvp-events] Supabase query failed: ${error?.message ?? 'No data returned'}`
    );
  }

  return (data as RSVPEvent[]).map((event, index) =>
    normalizeToUPAIEvent(event, index)
  );
}
