import { Economista } from '../../../domain/entities/Economista';
import { IEconomistaRepository } from '../../../domain/interfaces/IEconomistaRepository';
import { Result } from '../../../domain/common/Result';
import { GetEconomistaBySlugQuery } from './GetEconomistaBySlugQuery';

export class GetEconomistaBySlugHandler {
  constructor(private readonly repository: IEconomistaRepository) {}

  public async Handle(query: GetEconomistaBySlugQuery): Promise<Result<Economista>> {
    return this.repository.GetBySlug(query.slug);
  }
}
