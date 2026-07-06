import { IRecursoRepository } from '@/domain/interfaces';
import { Recurso } from '@/domain/entities/Recurso';
import { Result } from '@/domain/common/Result';
import { GetRecursoByIdQuery } from './GetRecursoByIdQuery';

export class GetRecursoByIdHandler {
  constructor(private readonly recursoRepository: IRecursoRepository) {}

  async Handle(query: GetRecursoByIdQuery): Promise<Result<Recurso>> {
    return this.recursoRepository.GetById(query.id);
  }
}
