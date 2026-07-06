import { ICategoriaRecursoRepository } from '../../../domain/interfaces/ICategoriaRecursoRepository';
import { CategoriaRecurso } from '../../../domain/entities/CategoriaRecurso';
import { Result } from '../../../domain/common/Result';
import { UpdateCategoriaRecursoCommand } from './UpdateCategoriaRecursoCommand';

export class UpdateCategoriaRecursoHandler {
  constructor(private readonly categoriaRecursoRepository: ICategoriaRecursoRepository) {}

  async Handle(command: UpdateCategoriaRecursoCommand): Promise<Result<CategoriaRecurso>> {
    const categoria = CategoriaRecurso.Hydrate({
      id: command.id,
      slug: command.slug,
      nombre: command.nombre,
      icono: command.icono,
      orden: command.orden ?? 0,
    });
    return this.categoriaRecursoRepository.Update(categoria);
  }
}
