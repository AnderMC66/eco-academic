import { Economista } from '../../../domain/entities/Economista';
import { IEconomistaRepository } from '../../../domain/interfaces/IEconomistaRepository';
import { Result } from '../../../domain/common/Result';

export class GetEconomistasHandler {
  constructor(private readonly repository: IEconomistaRepository) {}

  public async Handle(): Promise<Result<Economista[]>> {
    return this.repository.GetAll();
  }
}
