import { Result } from '../common/Result';
import { PensamientoEvento } from '../entities/PensamientoEvento';

export interface GetPensamientoEventosFiltro {
  escuela?: string;
}

export interface IPensamientoEventoRepository {
  GetAll(filtro?: GetPensamientoEventosFiltro): Promise<Result<PensamientoEvento[]>>;
  GetById(id: string): Promise<Result<PensamientoEvento>>;
  Create(evento: PensamientoEvento): Promise<Result<PensamientoEvento>>;
  Update(evento: PensamientoEvento): Promise<Result<PensamientoEvento>>;
  Delete(id: string): Promise<Result<void>>;
}
