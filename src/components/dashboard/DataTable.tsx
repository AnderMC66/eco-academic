import Link from 'next/link';

export interface DataTableColumn<T> {
  header: string;
  render: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  rows: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string;
  editHref: (row: T) => string;
  emptyMessage?: string;
}

/**
 * Tabla genérica de listado para el admin: columnas configurables + link de
 * edición por fila. El borrado vive en la página de edición (confirmación
 * explícita), no en la fila de la tabla.
 */
export function DataTable<T>({ rows, columns, rowKey, editHref, emptyMessage = 'Sin registros todavía.' }: DataTableProps<T>) {
  if (rows.length === 0) {
    return <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{emptyMessage}</p>;
  }

  return (
    <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: 'var(--surface-well)' }}>
            {columns.map((col) => (
              <th
                key={col.header}
                style={{
                  textAlign: 'left',
                  padding: '10px 16px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: 'var(--tracking-label)',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                {col.header}
              </th>
            ))}
            <th style={{ padding: '10px 16px' }} />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} style={{ borderTop: '1px solid var(--border-soft)' }}>
              {columns.map((col) => (
                <td key={col.header} style={{ padding: '10px 16px' }}>
                  {col.render(row)}
                </td>
              ))}
              <td style={{ padding: '10px 16px', textAlign: 'right' }}>
                <Link href={editHref(row)} style={{ color: 'var(--brand)' }}>
                  Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
