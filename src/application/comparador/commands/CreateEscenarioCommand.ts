export interface CreateEscenarioCommand {
  slug: string;
  titulo: string;
  descripcion: string;
  orden?: number;
}
