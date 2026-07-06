import { Materia } from '../entities/Materia';
import { Result } from '../common/Result';

export interface IMateriaRepository {
  GetAll(): Promise<Result<Materia[]>>;
  GetBySlug(slug: string): Promise<Result<Materia>>;
  GetById(id: string): Promise<Result<Materia>>;
  Create(materia: Materia): Promise<Result<Materia>>;
  Update(materia: Materia): Promise<Result<Materia>>;
  Delete(id: string): Promise<Result<void>>;
}
