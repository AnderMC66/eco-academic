import { Result } from '../../../domain/common/Result';
import { Indicador, type Direccion, type FuenteIndicador } from '../../../domain/entities/Indicador';
import type { IIndicadorRepository } from '../../../domain/interfaces/IIndicadorRepository';

export interface UpsertIndicadorCommand {
  simbolo: string;
  etiqueta: string;
  valor: string;
  cambio: string;
  direccion: Direccion;
  fuente: FuenteIndicador;
  visibleEnTicker: boolean;
  visibleEnDashboard: boolean;
  orden: number;
}

export class UpsertIndicadorHandler {
  constructor(private readonly repo: IIndicadorRepository) {}

  public async Handle(command: UpsertIndicadorCommand): Promise<Result<Indicador>> {
    const existing = await this.repo.GetBySimbolo(command.simbolo);

    const indicador = existing.isSuccess
      ? Indicador.Hydrate(existing.value!.id, { ...command }, new Date())
      : Indicador.Create({ ...command });

    return this.repo.Upsert(indicador);
  }
}
