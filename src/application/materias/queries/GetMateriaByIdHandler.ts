import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';
import { GetMateriaByIdQuery } from './GetMateriaByIdQuery';

export class GetMateriaByIdHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(query: GetMateriaByIdQuery): Promise<Result<Materia>> {
    return this.materiaRepository.GetById(query.id);
  }
}
