import { Response } from 'miragejs';

export function nowIso(): string {
  return new Date().toISOString();
}

export function jsonResponse<T>(data: T, message?: string) {
  return { data, message };
}

export function errorResponse(error: string, status: number): Response {
  return new Response(
    status,
    { 'Content-Type': 'application/json' },
    JSON.stringify({ error, status }),
  );
}

export function parseBody<T>(body: string | null): T | null {
  if (!body) {
    return null;
  }

  try {
    return JSON.parse(body) as T;
  } catch {
    return null;
  }
}

export function readModel<T extends object>(model: {
  id: string;
  attrs: T;
}): T & { id: string } {
  return { id: model.id, ...model.attrs };
}
