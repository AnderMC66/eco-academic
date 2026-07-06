import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { Escuela } from '../../../domain/entities/Escuela';
import { Result } from '../../../domain/common/Result';
import { CreateEscuelaCommand } from './CreateEscuelaCommand';

export class CreateEscuelaHandler {
  constructor(private readonly escuelaRepository: IEscuelaRepository) {}

  async Handle(command: CreateEscuelaCommand): Promise<Result<Escuela>> {
    const escuela = Escuela.Create(command);
    return this.escuelaRepository.Create(escuela);
  }
}
