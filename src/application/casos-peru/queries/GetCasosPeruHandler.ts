import { CasoPeru } from '../../../domain/entities/CasoPeru';
import { ICasoPeruRepository } from '../../../domain/interfaces/ICasoPeruRepository';
import { Result } from '../../../domain/common/Result';

export class GetCasosPeruHandler {
  constructor(private readonly repository: ICasoPeruRepository) {}

  public async Handle(): Promise<Result<CasoPeru[]>> {
    return this.repository.GetAll();
  }
}
