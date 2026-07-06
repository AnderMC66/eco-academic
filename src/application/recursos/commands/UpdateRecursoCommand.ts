export interface UpdateRecursoCommand {
  id: string;
  categoriaId: string;
  titulo: string;
  tag: string;
  descripcion: string;
  highlightLabel?: string | null;
  highlightValue?: string | null;
  urlExterna: string;
  icono: string;
  orden?: number;
}
