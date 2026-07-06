import { Result } from '../../../domain/common/Result';
import { Indicador } from '../../../domain/entities/Indicador';
import type { IIndicadorRepository, GetIndicadoresFiltro } from '../../../domain/interfaces/IIndicadorRepository';

export type GetIndicadoresQuery = GetIndicadoresFiltro;

export class GetIndicadoresHandler {
  constructor(private readonly repo: IIndicadorRepository) {}

  public async Handle(query: GetIndicadoresQuery): Promise<Result<Indicador[]>> {
    return this.repo.GetAll(query);
  }
}
