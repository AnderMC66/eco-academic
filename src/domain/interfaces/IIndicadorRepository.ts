import { Result } from '../common/Result';
import { Indicador } from '../entities/Indicador';

export interface GetIndicadoresFiltro {
  soloTicker?: boolean;
  soloDashboard?: boolean;
}

export interface IIndicadorRepository {
  GetAll(filtro?: GetIndicadoresFiltro): Promise<Result<Indicador[]>>;
  GetBySimbolo(simbolo: string): Promise<Result<Indicador>>;
  Upsert(indicador: Indicador): Promise<Result<Indicador>>;
  Delete(id: string): Promise<Result<void>>;
}
