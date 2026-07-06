export interface UpdateEscenarioCommand {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  orden?: number;
}
