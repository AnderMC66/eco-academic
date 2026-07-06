import { IRecursoRepository } from '../../../domain/interfaces/IRecursoRepository';
import { Recurso } from '../../../domain/entities/Recurso';
import { Result } from '../../../domain/common/Result';
import { UpdateRecursoCommand } from './UpdateRecursoCommand';

export class UpdateRecursoHandler {
  constructor(private readonly recursoRepository: IRecursoRepository) {}

  async Handle(command: UpdateRecursoCommand): Promise<Result<Recurso>> {
    const recurso = Recurso.Hydrate({
      id: command.id,
      categoriaId: command.categoriaId,
      titulo: command.titulo,
      tag: command.tag,
      descripcion: command.descripcion,
      highlightLabel: command.highlightLabel ?? null,
      highlightValue: command.highlightValue ?? null,
      urlExterna: command.urlExterna,
      icono: command.icono,
      orden: command.orden ?? 0,
    });
    return this.recursoRepository.Update(recurso);
  }
}
