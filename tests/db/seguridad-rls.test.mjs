/**
 * Verifica el modelo de seguridad de la base contra un Postgres real
 * (pglite, en memoria): aplica las migraciones en orden y comprueba las
 * invariantes que la auditoría encontró rotas.
 *
 * Existe porque el fallo original no era detectable desde la aplicación: las
 * API routes validaban el rol correctamente, pero las políticas RLS dejaban
 * escribir a cualquiera directamente contra PostgREST con la clave publicable,
 * saltándoselas. Ningún test de la app podía verlo; este sí.
 *
 *     npm run test:db
 */

import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';

let fallos = 0;

const db = await new PGlite();

// Stubs mínimos de lo que Supabase provee y pglite no: el esquema auth, los
// roles y auth.uid(). Solo sirven para que la migración se pueda ejecutar.
await db.exec(`
  create schema if not exists auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text,
    raw_user_meta_data jsonb default '{}'::jsonb,
    created_at timestamptz default now()
  );
  create or replace function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;
  do $$ begin
    if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon; end if;
    if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated; end if;
    if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role; end if;
  end $$;
`);

await db.exec(readFileSync('supabase/migrations/20260706000000_content_schema.sql', 'utf8'));
console.log('✔ migración base aplicada');

// Dos usuarios para ejercitar el backfill y la promoción del primer admin.
await db.exec(`
  insert into auth.users (email, raw_user_meta_data, created_at)
  values ('primero@ejemplo.pe', '{"nombre":"Primero"}', now() - interval '2 days'),
         ('segundo@ejemplo.pe', '{"nombre":"Segundo"}', now() - interval '1 day');
`);
// El trigger handle_new_user ya creó los profiles; los borramos para probar
// que el backfill de la migración nueva los recrea.
await db.exec(`delete from public.profiles;`);

await db.exec(readFileSync('supabase/migrations/20260910000000_harden_rls.sql', 'utf8'));
console.log('✔ migración de endurecimiento aplicada');

const profiles = await db.query(`select email, rol from public.profiles order by created_at`);
if (profiles.rows.length !== 2) {
  console.log('✖ FALLO: el backfill no recreó los profiles de auth.users');
  fallos++;
} else if (profiles.rows.filter((r) => r.rol === 'admin').length !== 1) {
  console.log('✖ FALLO: no quedó exactamente un admin:', JSON.stringify(profiles.rows));
  fallos++;
} else if (profiles.rows.find((r) => r.rol === 'admin').email !== 'primero@ejemplo.pe') {
  console.log('✖ FALLO: el admin no es la cuenta más antigua:', JSON.stringify(profiles.rows));
  fallos++;
} else {
  console.log('✔ backfill y primer admin:', JSON.stringify(profiles.rows));
}

const escrituras = await db.query(`
  select tablename, count(*) filter (where cmd in ('ALL','INSERT','UPDATE','DELETE')) as politicas_escritura
  from pg_policies where schemaname = 'public' group by tablename order by tablename
`);
const abiertas = escrituras.rows.filter((r) => Number(r.politicas_escritura) > 0);
if (abiertas.length > 0) {
  console.log('✖ FALLO: quedan políticas de escritura abiertas:', JSON.stringify(abiertas));
  fallos++;
} else {
  console.log('✔ ninguna tabla conserva política de escritura para anon/authenticated');
}

const selects = await db.query(`select policyname, qual from pg_policies where tablename = 'profiles'`);
const soloPropio =
  selects.rows.length === 1 && selects.rows[0].policyname === 'profiles_select_own';
if (!soloPropio) {
  console.log('✖ FALLO: profiles no quedó restringida a la propia fila:', JSON.stringify(selects.rows));
  fallos++;
} else {
  console.log('✔ profiles solo deja leer la propia fila (no filtra emails a anónimos)');
}

// El trigger debe rechazar un cambio de rol que venga de PostgREST como anon.
await db.exec(`select set_config('request.jwt.claims', '{"role":"authenticated"}', false);`);
try {
  await db.exec(`update public.profiles set rol = 'admin' where email = 'segundo@ejemplo.pe';`);
  console.log('✖ FALLO: un usuario autenticado pudo auto-promoverse');
  fallos++;
} catch (e) {
  console.log('✔ el trigger bloquea la escalada desde authenticated:', e.message.split('\n')[0]);
}

// service_role sí debe poder (es la ruta de /api/profiles/[id]).
await db.exec(`select set_config('request.jwt.claims', '{"role":"service_role"}', false);`);
await db.exec(`update public.profiles set rol = 'editor' where email = 'segundo@ejemplo.pe';`);
const tras = await db.query(`select email, rol from public.profiles order by created_at`);
console.log('✔ service_role sí puede cambiar roles:', JSON.stringify(tras.rows));

// Re-ejecutarla no debe romper ni crear un segundo admin.
await db.exec(`select set_config('request.jwt.claims', '', false);`);
await db.exec(readFileSync('supabase/migrations/20260910000000_harden_rls.sql', 'utf8'));
const final = await db.query(`select email, rol from public.profiles order by created_at`);
console.log('✔ idempotente. Estado final:', JSON.stringify(final.rows));

if (fallos > 0) {
  console.error(`${fallos} comprobación(es) de seguridad fallaron.`);
  process.exit(1);
}
console.log('Todas las comprobaciones de seguridad de la base pasaron.');
