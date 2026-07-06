import { CasoPeru } from '../entities/CasoPeru';
import { Result } from '../common/Result';

export interface ICasoPeruRepository {
  GetAll(): Promise<Result<CasoPeru[]>>;
  GetBySlug(slug: string): Promise<Result<CasoPeru>>;
  GetById(id: string): Promise<Result<CasoPeru>>;
  Create(caso: CasoPeru): Promise<Result<CasoPeru>>;
  Update(caso: CasoPeru): Promise<Result<CasoPeru>>;
  Delete(id: string): Promise<Result<void>>;
}
