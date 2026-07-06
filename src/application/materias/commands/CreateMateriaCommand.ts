export interface CreateMateriaCommand {
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  orden?: number;
}
