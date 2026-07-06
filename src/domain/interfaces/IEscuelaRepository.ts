import { Escuela } from '../entities/Escuela';
import { Result } from '../common/Result';

export interface IEscuelaRepository {
  GetAll(): Promise<Result<Escuela[]>>;
  GetById(id: string): Promise<Result<Escuela>>;
  Create(escuela: Escuela): Promise<Result<Escuela>>;
  Update(escuela: Escuela): Promise<Result<Escuela>>;
  Delete(id: string): Promise<Result<void>>;
}
