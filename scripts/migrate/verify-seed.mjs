import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATION = path.resolve(__dirname, '../../supabase/migrations/20260706000000_content_schema.sql');
const SEED = path.resolve(__dirname, '../../supabase/seed.sql');

const TABLES = [
  'materias', 'temas', 'economistas', 'casos_peru', 'pensamiento_eventos',
  'escuelas', 'escenarios', 'escenario_respuestas', 'categorias_recursos',
  'recursos', 'indicadores', 'config',
];

/**
 * Aplica la migración de schema + supabase/seed.sql contra un Postgres real
 * embebido (pglite, sin Docker) para verificar que ambos son válidos y que
 * las FKs resuelven — sin depender de tener Supabase local ni credenciales
 * de un proyecto real. `auth.users`/`auth.uid()` se stubean al mínimo: solo
 * lo que la migración referencia vía FK/RLS, no reproducen Supabase Auth.
 */
async function main() {
  const db = new PGlite();

  await db.exec(`
    create schema if not exists auth;
    create table auth.users (
      id uuid primary key default gen_random_uuid(),
      email text
    );
    create function auth.uid() returns uuid language sql as $$ select null::uuid $$;
  `);

  const migrationSql = await readFile(MIGRATION, 'utf-8');
  await db.exec(migrationSql);
  console.log('migración: OK');

  const seedSql = await readFile(SEED, 'utf-8');
  await db.exec(seedSql);
  console.log('seed: OK');

  for (const table of TABLES) {
    const res = await db.query(`select count(*) from public.${table}`);
    console.log(`  ${table}: ${res.rows[0].count}`);
  }

  const orphanTemas = await db.query(`
    select count(*) from public.temas t
    left join public.materias m on m.id = t.materia_id
    where m.id is null
  `);
  const orphanRespuestas = await db.query(`
    select count(*) from public.escenario_respuestas r
    left join public.escenarios e on e.id = r.escenario_id
    left join public.escuelas s on s.id = r.escuela_id
    where e.id is null or s.id is null
  `);
  const orphanRecursos = await db.query(`
    select count(*) from public.recursos r
    left join public.categorias_recursos c on c.id = r.categoria_id
    where c.id is null
  `);

  const orphanCounts = {
    temas: Number(orphanTemas.rows[0].count),
    escenario_respuestas: Number(orphanRespuestas.rows[0].count),
    recursos: Number(orphanRecursos.rows[0].count),
  };
  console.log('huérfanos:', orphanCounts);

  const hasOrphans = Object.values(orphanCounts).some((n) => n > 0);
  if (hasOrphans) {
    console.error('FALLÓ: hay filas con foreign keys que no resuelven.');
    process.exit(1);
  }

  await db.close();
  console.log('OK: migración + seed aplicados sin errores, sin huérfanos.');
}

main().catch((err) => {
  console.error('FALLÓ:', err.message);
  process.exit(1);
});
