import { ICasoPeruRepository } from '@/domain/interfaces';
import { CasoPeru } from '@/domain/entities/CasoPeru';
import { Result } from '@/domain/common/Result';
import { GetCasoPeruByIdQuery } from './GetCasoPeruByIdQuery';

export class GetCasoPeruByIdHandler {
  constructor(private readonly casoPeruRepository: ICasoPeruRepository) {}

  async Handle(query: GetCasoPeruByIdQuery): Promise<Result<CasoPeru>> {
    return this.casoPeruRepository.GetById(query.id);
  }
}
