export interface UpsertEscenarioRespuestaCommand {
  id?: string;
  escenarioId: string;
  escuelaId: string;
  diagnosticoMd: string;
  recetaMd: string;
  riesgoMd: string;
  frase: string;
}
