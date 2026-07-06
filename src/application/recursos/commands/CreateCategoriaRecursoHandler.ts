import { ICategoriaRecursoRepository } from '../../../domain/interfaces/ICategoriaRecursoRepository';
import { CategoriaRecurso } from '../../../domain/entities/CategoriaRecurso';
import { Result } from '../../../domain/common/Result';
import { CreateCategoriaRecursoCommand } from './CreateCategoriaRecursoCommand';

export class CreateCategoriaRecursoHandler {
  constructor(private readonly categoriaRecursoRepository: ICategoriaRecursoRepository) {}

  async Handle(command: CreateCategoriaRecursoCommand): Promise<Result<CategoriaRecurso>> {
    const categoria = CategoriaRecurso.Create(command);
    return this.categoriaRecursoRepository.Create(categoria);
  }
}
