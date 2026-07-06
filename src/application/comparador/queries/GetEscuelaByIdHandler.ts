import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { Escuela } from '../../../domain/entities/Escuela';
import { Result } from '../../../domain/common/Result';
import { GetEscuelaByIdQuery } from './GetEscuelaByIdQuery';

export class GetEscuelaByIdHandler {
  constructor(private readonly escuelaRepository: IEscuelaRepository) {}

  async Handle(query: GetEscuelaByIdQuery): Promise<Result<Escuela>> {
    return this.escuelaRepository.GetById(query.id);
  }
}
