import { IMateriaRepository } from '@/domain/interfaces';
import { Result } from '@/domain/common/Result';
import { DeleteMateriaCommand } from './DeleteMateriaCommand';

export class DeleteMateriaHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(command: DeleteMateriaCommand): Promise<Result<void>> {
    return this.materiaRepository.Delete(command.id);
  }
}
