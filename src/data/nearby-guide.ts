import data from './nearby-editorial.json';

interface NearbyGuide {
  query?: string;
  route: readonly string[];
  manager?: readonly string[];
  context?: readonly string[];
  source?: string;
}

const guides: Record<string, NearbyGuide> = data;

export function nearbyGuide(slug: string): NearbyGuide {
  const guide = guides[slug];
  if (!guide) throw new Error(`Missing visitor guide: ${slug}`);
  return guide;
}

export function nearbyMapUrl(destination: string): string {
  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set('query', destination);
  return url.href;
}
