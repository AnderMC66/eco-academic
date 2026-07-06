import { Tema } from '../entities/Tema';
import { Result } from '../common/Result';

export interface ITemaRepository {
  GetByMateria(materiaId: string): Promise<Result<Tema[]>>;
  GetById(id: string): Promise<Result<Tema>>;
  Create(tema: Tema): Promise<Result<Tema>>;
  Update(tema: Tema): Promise<Result<Tema>>;
  Delete(id: string): Promise<Result<void>>;
}
