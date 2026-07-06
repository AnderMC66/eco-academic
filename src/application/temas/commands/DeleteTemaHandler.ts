import { ITemaRepository } from '@/domain/interfaces';
import { Result } from '@/domain/common/Result';
import { DeleteTemaCommand } from './DeleteTemaCommand';

export class DeleteTemaHandler {
  constructor(private readonly temaRepository: ITemaRepository) {}

  async Handle(command: DeleteTemaCommand): Promise<Result<void>> {
    return this.temaRepository.Delete(command.id);
  }
}
