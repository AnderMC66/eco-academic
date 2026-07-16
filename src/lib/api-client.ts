/**
 * Helper de peticiones JSON para los formularios del dashboard.
 *
 * Nunca lanza: los fallos de red y las respuestas no-OK se devuelven como
 * `{ ok: false, error }`, así los formularios no se quedan colgados en
 * "Guardando…" cuando el fetch explota fuera de un try/catch.
 */
export interface ApiResult<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
}

export async function requestJson<T = unknown>(
  url: string,
  options?: { method?: string; body?: unknown },
): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, {
      method: options?.method ?? 'GET',
      headers: options?.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, error: typeof body.error === 'string' ? body.error : `Error ${res.status}` };
    }

    if (res.status === 204) {
      return { ok: true };
    }

    const data = (await res.json().catch(() => undefined)) as T | undefined;
    return { ok: true, data };
  } catch {
    return { ok: false, error: 'Error de red: revisa tu conexión e inténtalo de nuevo.' };
  }
}
