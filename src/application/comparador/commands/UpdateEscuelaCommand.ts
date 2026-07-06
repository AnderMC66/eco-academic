export interface UpdateEscuelaCommand {
  id: string;
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden?: number;
}
