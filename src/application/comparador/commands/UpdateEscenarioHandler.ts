import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { Escenario } from '../../../domain/entities/Escenario';
import { Result } from '../../../domain/common/Result';
import { UpdateEscenarioCommand } from './UpdateEscenarioCommand';

export class UpdateEscenarioHandler {
  constructor(private readonly escenarioRepository: IEscenarioRepository) {}

  async Handle(command: UpdateEscenarioCommand): Promise<Result<Escenario>> {
    const existing = await this.escenarioRepository.GetById(command.id);
    if (existing.isFailure) {
      return Result.Failure<Escenario>(existing.error ?? 'Escenario not found');
    }

    const escenario = Escenario.Hydrate({
      id: command.id,
      slug: command.slug,
      titulo: command.titulo,
      descripcion: command.descripcion,
      orden: command.orden ?? existing.value!.orden,
    });

    return this.escenarioRepository.Update(escenario);
  }
}
