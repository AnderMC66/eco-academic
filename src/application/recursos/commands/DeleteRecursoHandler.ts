import { IRecursoRepository } from '../../../domain/interfaces/IRecursoRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteRecursoCommand } from './DeleteRecursoCommand';

export class DeleteRecursoHandler {
  constructor(private readonly recursoRepository: IRecursoRepository) {}

  async Handle(command: DeleteRecursoCommand): Promise<Result<void>> {
    return this.recursoRepository.Delete(command.id);
  }
}
