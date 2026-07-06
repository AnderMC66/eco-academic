import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteEscuelaCommand } from './DeleteEscuelaCommand';

export class DeleteEscuelaHandler {
  constructor(private readonly escuelaRepository: IEscuelaRepository) {}

  async Handle(command: DeleteEscuelaCommand): Promise<Result<void>> {
    return this.escuelaRepository.Delete(command.id);
  }
}
