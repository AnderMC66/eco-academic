import { ITemaRepository } from '@/domain/interfaces';
import { Tema } from '@/domain/entities/Tema';
import { Result } from '@/domain/common/Result';
import { GetTemaByIdQuery } from './GetTemaByIdQuery';

export class GetTemaByIdHandler {
  constructor(private readonly temaRepository: ITemaRepository) {}

  async Handle(query: GetTemaByIdQuery): Promise<Result<Tema>> {
    return this.temaRepository.GetById(query.id);
  }
}
