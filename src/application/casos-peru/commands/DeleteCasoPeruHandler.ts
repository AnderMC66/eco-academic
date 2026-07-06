import { ICasoPeruRepository } from '../../../domain/interfaces/ICasoPeruRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteCasoPeruCommand } from './DeleteCasoPeruCommand';

export class DeleteCasoPeruHandler {
  constructor(private readonly repository: ICasoPeruRepository) {}

  public async Handle(command: DeleteCasoPeruCommand): Promise<Result<void>> {
    return this.repository.Delete(command.id);
  }
}
