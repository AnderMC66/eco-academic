import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';
import { GetMateriaBySlugQuery } from './GetMateriaBySlugQuery';

export class GetMateriaBySlugHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(query: GetMateriaBySlugQuery): Promise<Result<Materia>> {
    return this.materiaRepository.GetBySlug(query.slug);
  }
}
