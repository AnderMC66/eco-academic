import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { Escuela } from '../../../domain/entities/Escuela';
import { Result } from '../../../domain/common/Result';

export class GetEscuelasHandler {
  constructor(private readonly escuelaRepository: IEscuelaRepository) {}

  async Handle(): Promise<Result<Escuela[]>> {
    return this.escuelaRepository.GetAll();
  }
}
