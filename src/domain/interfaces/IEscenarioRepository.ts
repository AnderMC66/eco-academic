import { Escenario } from '../entities/Escenario';
import { Result } from '../common/Result';

export interface IEscenarioRepository {
  GetAll(): Promise<Result<Escenario[]>>;
  GetById(id: string): Promise<Result<Escenario>>;
  Create(escenario: Escenario): Promise<Result<Escenario>>;
  Update(escenario: Escenario): Promise<Result<Escenario>>;
  Delete(id: string): Promise<Result<void>>;
}
