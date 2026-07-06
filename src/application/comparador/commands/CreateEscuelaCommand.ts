export interface CreateEscuelaCommand {
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden?: number;
}
