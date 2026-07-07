// One-off: corrige solo la tabla pensamiento_eventos en el proyecto Supabase
// real (la migración original guardó `figuras` como strings planos en vez de
// {nombre, economista_slug}). No toca ninguna otra tabla.
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';
import { extractPensamiento } from './extract-pensamiento.mjs';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  throw new Error('Definí NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en el entorno antes de correr esto.');
}

const supabase = createClient(url, key);
const eventos = await extractPensamiento();

const { error: deleteError } = await supabase.from('pensamiento_eventos').delete().not('id', 'is', null);
if (deleteError) throw new Error(`Error borrando pensamiento_eventos: ${deleteError.message}`);
console.log('pensamiento_eventos: filas viejas borradas');

const rows = eventos.map((e) => ({
  id: randomUUID(),
  escuela: e.escuela,
  periodo: e.periodo,
  titulo: e.titulo,
  cuerpo_md: e.cuerpoMd,
  cita: e.cita,
  figuras: e.figuras,
  orden: e.orden,
}));

const { error: insertError } = await supabase.from('pensamiento_eventos').insert(rows);
if (insertError) throw new Error(`Error insertando pensamiento_eventos: ${insertError.message}`);

console.log(`pensamiento_eventos: ${rows.length} filas insertadas con figuras corregidas`);
