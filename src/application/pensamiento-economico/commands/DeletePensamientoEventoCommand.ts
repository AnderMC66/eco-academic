import { Result } from '../../../domain/common/Result';
import type { IPensamientoEventoRepository } from '../../../domain/interfaces/IPensamientoEventoRepository';

export interface DeletePensamientoEventoCommand {
  id: string;
}

export class DeletePensamientoEventoHandler {
  constructor(private readonly repo: IPensamientoEventoRepository) {}

  public async Handle(command: DeletePensamientoEventoCommand): Promise<Result<void>> {
    return this.repo.Delete(command.id);
  }
}
