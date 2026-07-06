import { IEscuelaRepository } from '../../../domain/interfaces/IEscuelaRepository';
import { Escuela } from '../../../domain/entities/Escuela';
import { Result } from '../../../domain/common/Result';
import { UpdateEscuelaCommand } from './UpdateEscuelaCommand';

export class UpdateEscuelaHandler {
  constructor(private readonly escuelaRepository: IEscuelaRepository) {}

  async Handle(command: UpdateEscuelaCommand): Promise<Result<Escuela>> {
    const existing = await this.escuelaRepository.GetById(command.id);
    if (existing.isFailure) {
      return Result.Failure<Escuela>(existing.error ?? 'Escuela not found');
    }

    const escuela = Escuela.Hydrate({
      id: command.id,
      slug: command.slug,
      nombre: command.nombre,
      figuras: command.figuras,
      color: command.color,
      orden: command.orden ?? existing.value!.orden,
    });

    return this.escuelaRepository.Update(escuela);
  }
}
