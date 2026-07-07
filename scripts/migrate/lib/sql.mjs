export function sqlString(value) {
  if (value === null || value === undefined) return 'null';
  return `'${String(value).replace(/'/g, "''")}'`;
}

export function sqlNumber(value) {
  if (value === null || value === undefined) return 'null';
  return String(value);
}

export function sqlBool(value) {
  return value ? 'true' : 'false';
}

export function sqlTextArray(values) {
  if (!values || values.length === 0) return "'{}'";
  const escaped = values.map((v) => `"${String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`);
  // Doblar comillas simples DESPUÉS de armar el literal de array de Postgres:
  // el literal completo va entre comillas simples (literal de SQL) y
  // cualquier ' que traiga el texto original rompería esa cadena si no se escapa.
  return `'${`{${escaped.join(',')}}`.replace(/'/g, "''")}'`;
}

export function sqlJson(value) {
  return `'${JSON.stringify(value).replace(/'/g, "''")}'::jsonb`;
}

export function insertStatement(table, columns, rows) {
  if (rows.length === 0) return '';
  const values = rows
    .map((row) => `  (${columns.map((c) => row[c]).join(', ')})`)
    .join(',\n');
  return `insert into public.${table} (${columns.join(', ')})\nvalues\n${values};\n`;
}
