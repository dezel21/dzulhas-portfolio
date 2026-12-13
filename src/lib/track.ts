import type { TrackKey } from '@/types/portfolio';

const TRACKS: TrackKey[] = ['all', 'software', 'data', 'system'];

export function readTrackFromUrl(): TrackKey {
  const t = new URLSearchParams(window.location.search).get('track');
  return t && (TRACKS as string[]).includes(t) ? (t as TrackKey) : 'all';
}

export function writeTrackToUrl(track: TrackKey) {
  const url = new URL(window.location.href);
  if (track === 'all') url.searchParams.delete('track');
  else url.searchParams.set('track', track);
  window.history.replaceState(window.history.state, '', url.toString());
}

export function readHash(): string {
  return decodeURIComponent(window.location.hash.replace(/^#/, ''));
}

export function setHash(id: string) {
  const url = new URL(window.location.href);
  url.hash = id;
  window.history.replaceState(window.history.state, '', url.toString());
}

export function clearHash() {
  const url = new URL(window.location.href);
  url.hash = '';
  window.history.replaceState(window.history.state, '', url.pathname + url.search);
}
