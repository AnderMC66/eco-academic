import { ITemaRepository } from '@/domain/interfaces';
import { Tema } from '@/domain/entities/Tema';
import { Result } from '@/domain/common/Result';
import { GetTemasByMateriaQuery } from './GetTemasByMateriaQuery';

export class GetTemasByMateriaHandler {
  constructor(private readonly temaRepository: ITemaRepository) {}

  async Handle(query: GetTemasByMateriaQuery): Promise<Result<Tema[]>> {
    return this.temaRepository.GetByMateria(query.materiaId);
  }
}
