import type { IPensamientoEventoRepository } from '../../../domain/interfaces/IPensamientoEventoRepository';
import { PensamientoEvento } from '../../../domain/entities/PensamientoEvento';
import { Result } from '../../../domain/common/Result';
import { GetPensamientoEventoByIdQuery } from './GetPensamientoEventoByIdQuery';

export class GetPensamientoEventoByIdHandler {
  constructor(private readonly repo: IPensamientoEventoRepository) {}

  async Handle(query: GetPensamientoEventoByIdQuery): Promise<Result<PensamientoEvento>> {
    return this.repo.GetById(query.id);
  }
}
