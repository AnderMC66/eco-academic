import { Economista } from '../entities/Economista';
import { Result } from '../common/Result';

export interface IEconomistaRepository {
  GetAll(): Promise<Result<Economista[]>>;
  GetBySlug(slug: string): Promise<Result<Economista>>;
  GetById(id: string): Promise<Result<Economista>>;
  Create(economista: Economista): Promise<Result<Economista>>;
  Update(economista: Economista): Promise<Result<Economista>>;
  Delete(id: string): Promise<Result<void>>;
}
