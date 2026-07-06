import { EscenarioRespuesta } from '../entities/EscenarioRespuesta';
import { Result } from '../common/Result';

export interface IEscenarioRespuestaRepository {
  GetByEscenario(escenarioId: string): Promise<Result<EscenarioRespuesta[]>>;
  Upsert(respuesta: EscenarioRespuesta): Promise<Result<EscenarioRespuesta>>;
}
