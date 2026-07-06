export interface UpdateCategoriaRecursoCommand {
  id: string;
  slug: string;
  nombre: string;
  icono: string;
  orden?: number;
}
