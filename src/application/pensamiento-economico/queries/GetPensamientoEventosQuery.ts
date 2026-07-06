import { Result } from '../../../domain/common/Result';
import { PensamientoEvento } from '../../../domain/entities/PensamientoEvento';
import type {
  IPensamientoEventoRepository,
  GetPensamientoEventosFiltro,
} from '../../../domain/interfaces/IPensamientoEventoRepository';

export type GetPensamientoEventosQuery = GetPensamientoEventosFiltro;

export class GetPensamientoEventosHandler {
  constructor(private readonly repo: IPensamientoEventoRepository) {}

  public async Handle(query: GetPensamientoEventosQuery): Promise<Result<PensamientoEvento[]>> {
    return this.repo.GetAll(query);
  }
}
