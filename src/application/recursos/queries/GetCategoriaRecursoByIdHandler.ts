import { ICategoriaRecursoRepository } from '@/domain/interfaces';
import { CategoriaRecurso } from '@/domain/entities/CategoriaRecurso';
import { Result } from '@/domain/common/Result';
import { GetCategoriaRecursoByIdQuery } from './GetCategoriaRecursoByIdQuery';

export class GetCategoriaRecursoByIdHandler {
  constructor(private readonly categoriaRecursoRepository: ICategoriaRecursoRepository) {}

  async Handle(query: GetCategoriaRecursoByIdQuery): Promise<Result<CategoriaRecurso>> {
    return this.categoriaRecursoRepository.GetById(query.id);
  }
}
