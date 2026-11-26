'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignIn, SignUp } from '@/infrastructure/auth/AuthActions';
import { Card, Button, MicroLabel } from '@/components/ui';

type Modo = 'entrar' | 'registrarse';

/**
 * Supabase devuelve sus errores en inglés y con vocabulario de infraestructura
 * ("Invalid login credentials"). Se traducen a mensajes accionables; lo que no
 * esté mapeado cae a un texto genérico en vez de mostrar el original crudo.
 */
function mensajeDeError(raw: string | undefined, modo: Modo): string {
  const texto = (raw ?? '').toLowerCase();

  if (texto.includes('invalid login credentials')) return 'Email o contraseña incorrectos.';
  if (texto.includes('email not confirmed')) return 'Confirma tu email antes de entrar: revisa tu bandeja.';
  if (texto.includes('user already registered') || texto.includes('already been registered')) {
    return 'Ese email ya está registrado. Inicia sesión en su lugar.';
  }
  if (texto.includes('password should be at least')) {
    return 'La contraseña es demasiado corta: usa al menos 6 caracteres.';
  }
  if (texto.includes('rate limit') || texto.includes('too many')) {
    return 'Demasiados intentos seguidos. Espera un minuto e inténtalo de nuevo.';
  }
  if (texto.includes('signups not allowed') || texto.includes('signup is disabled')) {
    return 'El registro está deshabilitado en este momento.';
  }

  return modo === 'entrar' ? 'No se pudo iniciar sesión.' : 'No se pudo crear la cuenta.';
}

export default function LoginPage() {
  const router = useRouter();
  const [modo, setModo] = useState<Modo>('entrar');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function cambiarModo(nuevo: Modo) {
    setModo(nuevo);
    setError(null);
    setAviso(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setAviso(null);
    setLoading(true);

    try {
      if (modo === 'entrar') {
        const result = await SignIn(email, password);
        if (!result.ok) {
          setError(mensajeDeError(result.error, modo));
          return;
        }
        router.push('/dashboard');
        router.refresh();
        return;
      }

      const result = await SignUp(email, password, nombre);
      if (!result.ok) {
        setError(mensajeDeError(result.error, modo));
        return;
      }

      // Con confirmación de email activada en Supabase no hay sesión todavía;
      // sin ella, sí la hay. Se avisa en vez de redirigir a ciegas al panel,
      // que rebotaría a '/' por no tener aún rol de editor.
      setAviso(
        'Cuenta creada. Si tu proyecto exige confirmación por email, revisa tu bandeja antes de entrar. ' +
          'Un administrador debe darte rol de editor para acceder al panel.',
      );
      setModo('entrar');
      setPassword('');
    } catch {
      setError('Error de red: revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  const esRegistro = modo === 'registrarse';

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <Card style={{ width: '100%', maxWidth: 360 }}>
        <MicroLabel>Panel admin</MicroLabel>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginTop: 8, marginBottom: 20 }}>
          {esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {esRegistro && (
            <div>
              <label className="form-label" htmlFor="nombre">
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                autoComplete="name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="form-input"
                style={{ padding: '10px 12px', fontSize: 14 }}
              />
            </div>
          )}
          <div>
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              style={{ padding: '10px 12px', fontSize: 14 }}
            />
          </div>
          <div>
            <label className="form-label" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              autoComplete={esRegistro ? 'new-password' : 'current-password'}
              minLength={esRegistro ? 6 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
              style={{ padding: '10px 12px', fontSize: 14 }}
            />
          </div>

          {error && (
            <p role="alert" style={{ color: 'var(--data-down)', fontSize: 13 }}>
              {error}
            </p>
          )}
          {aviso && (
            <p role="status" style={{ color: 'var(--data-up)', fontSize: 13, lineHeight: 1.5 }}>
              {aviso}
            </p>
          )}

          <Button type="submit" variant="solid" disabled={loading} style={{ width: '100%' }}>
            {loading ? (esRegistro ? 'Creando…' : 'Ingresando…') : esRegistro ? 'Crear cuenta' : 'Ingresar'}
          </Button>
        </form>

        <p style={{ marginTop: 20, fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
          {esRegistro ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
          <button
            type="button"
            onClick={() => cambiarModo(esRegistro ? 'entrar' : 'registrarse')}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'var(--brand)',
              cursor: 'pointer',
              font: 'inherit',
              textDecoration: 'underline',
            }}
          >
            {esRegistro ? 'Inicia sesión' : 'Regístrate'}
          </button>
        </p>
      </Card>
    </main>
  );
}
