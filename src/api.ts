import type { ApiStatus, Place, PlaceWithStops, Stop } from './types';

// In dev, Vite proxies /api to the local Express server (see vite.config.js).
// In production, set VITE_API_URL to the deployed API (e.g. Render).
const API_BASE = import.meta.env.VITE_API_URL ?? '';

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      (data as { error?: string }).error || `Request failed (${res.status})`
    );
  }
  return data as T;
}

export async function fetchStatus(): Promise<ApiStatus> {
  const res = await fetch(`${API_BASE}/api/status`);
  return handleResponse<ApiStatus>(res);
}

export async function fetchPlaces(): Promise<Place[]> {
  const res = await fetch(`${API_BASE}/api/places`);
  return handleResponse<Place[]>(res);
}

export async function fetchPlace(id: string): Promise<PlaceWithStops> {
  const res = await fetch(`${API_BASE}/api/places/${id}`);
  return handleResponse<PlaceWithStops>(res);
}

export async function createPlace(
  place: Omit<Place, '_id' | 'isPlaceholder' | 'stopCount' | 'createdAt' | 'updatedAt'>
): Promise<Place> {
  const res = await fetch(`${API_BASE}/api/places`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(place),
  });
  return handleResponse<Place>(res);
}

export async function createStop(
  placeId: string,
  stop: Omit<Stop, '_id' | 'placeId' | 'createdAt' | 'updatedAt'>
): Promise<Stop> {
  const res = await fetch(`${API_BASE}/api/places/${placeId}/stops`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stop),
  });
  return handleResponse<Stop>(res);
}

// Uploads a photo to Cloudinary via the API. Throws with the server's
// message when uploads are not configured (HTTP 503) — the form then
// falls back to an image URL instead.
export async function uploadPhoto(file: File): Promise<string> {
  const form = new FormData();
  form.append('image', file);
  const res = await fetch(`${API_BASE}/api/upload`, {
    method: 'POST',
    body: form,
  });
  const data = await handleResponse<{ url: string }>(res);
  return data.url;
}
