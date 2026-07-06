import { ICategoriaRecursoRepository } from '../../../domain/interfaces/ICategoriaRecursoRepository';
import { Result } from '../../../domain/common/Result';
import { DeleteCategoriaRecursoCommand } from './DeleteCategoriaRecursoCommand';

export class DeleteCategoriaRecursoHandler {
  constructor(private readonly categoriaRecursoRepository: ICategoriaRecursoRepository) {}

  async Handle(command: DeleteCategoriaRecursoCommand): Promise<Result<void>> {
    return this.categoriaRecursoRepository.Delete(command.id);
  }
}
