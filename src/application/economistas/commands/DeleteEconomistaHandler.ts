import { IEconomistaRepository } from '../../../domain/interfaces/IEconomistaRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteEconomistaCommand } from './DeleteEconomistaCommand';

export class DeleteEconomistaHandler {
  constructor(private readonly repository: IEconomistaRepository) {}

  public async Handle(command: DeleteEconomistaCommand): Promise<Result<void>> {
    return this.repository.Delete(command.id);
  }
}
