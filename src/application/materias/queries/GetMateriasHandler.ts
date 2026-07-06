import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';

export class GetMateriasHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(): Promise<Result<Materia[]>> {
    return this.materiaRepository.GetAll();
  }
}
