import { Recurso } from '../entities/Recurso';
import { Result } from '../common/Result';

export interface IRecursoRepository {
  GetAll(): Promise<Result<Recurso[]>>;
  GetById(id: string): Promise<Result<Recurso>>;
  Create(recurso: Recurso): Promise<Result<Recurso>>;
  Update(recurso: Recurso): Promise<Result<Recurso>>;
  Delete(id: string): Promise<Result<void>>;
}
