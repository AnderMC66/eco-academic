export interface UpdateTemaCommand {
  id: string;
  materiaId: string;
  slug: string;
  titulo: string;
  bodyMd: string;
  tieneHerramienta: boolean;
  herramientaRef: string | null;
  orden: number;
}
