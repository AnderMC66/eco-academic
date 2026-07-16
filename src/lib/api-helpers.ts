import { NextResponse } from 'next/server';

/**
 * Utilidades compartidas por los Route Handlers de /api.
 */

/**
 * Respuesta 500 uniforme: el detalle va al log del servidor, nunca al
 * cliente (los mensajes crudos del repositorio pueden filtrar internals
 * de la base de datos).
 */
export function InternalError(context: string, detail: unknown): NextResponse {
  console.error(`[api] ${context}:`, detail);
  return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
}

/**
 * Parseo seguro del cuerpo JSON: un body malformado devuelve null en vez de
 * lanzar (y convertirse en un 500 sin manejar).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function ParseJsonBody(request: Request): Promise<any | null> {
  try {
    const body = await request.json();
    return typeof body === 'object' && body !== null ? body : null;
  } catch {
    return null;
  }
}

/** Formato de slug aceptado: minúsculas, números y guiones (kebab-case). */
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function InvalidSlugResponse(): NextResponse {
  return NextResponse.json(
    { error: 'Slug inválido: usa solo minúsculas, números y guiones (ej. "mi-slug")' },
    { status: 400 },
  );
}

/** Cache CDN corta para GETs de contenido público. */
export const PUBLIC_CACHE_HEADERS = {
  'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
};
