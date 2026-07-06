import { IEconomistaRepository } from '@/domain/interfaces';
import { Economista } from '@/domain/entities/Economista';
import { Result } from '@/domain/common/Result';
import { GetEconomistaByIdQuery } from './GetEconomistaByIdQuery';

export class GetEconomistaByIdHandler {
  constructor(private readonly economistaRepository: IEconomistaRepository) {}

  async Handle(query: GetEconomistaByIdQuery): Promise<Result<Economista>> {
    return this.economistaRepository.GetById(query.id);
  }
}
