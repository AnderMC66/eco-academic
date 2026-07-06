import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteEscenarioCommand } from './DeleteEscenarioCommand';

export class DeleteEscenarioHandler {
  constructor(private readonly escenarioRepository: IEscenarioRepository) {}

  async Handle(command: DeleteEscenarioCommand): Promise<Result<void>> {
    return this.escenarioRepository.Delete(command.id);
  }
}
