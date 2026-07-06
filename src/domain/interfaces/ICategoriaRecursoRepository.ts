import { CategoriaRecurso } from '../entities/CategoriaRecurso';
import { Result } from '../common/Result';

export interface ICategoriaRecursoRepository {
  GetAll(): Promise<Result<CategoriaRecurso[]>>;
  GetById(id: string): Promise<Result<CategoriaRecurso>>;
  Create(categoria: CategoriaRecurso): Promise<Result<CategoriaRecurso>>;
  Update(categoria: CategoriaRecurso): Promise<Result<CategoriaRecurso>>;
  Delete(id: string): Promise<Result<void>>;
}
