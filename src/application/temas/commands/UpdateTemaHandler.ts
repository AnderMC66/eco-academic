import { ITemaRepository } from '@/domain/interfaces';
import { Tema } from '@/domain/entities/Tema';
import { Result } from '@/domain/common/Result';
import { UpdateTemaCommand } from './UpdateTemaCommand';

export class UpdateTemaHandler {
  constructor(private readonly temaRepository: ITemaRepository) {}

  async Handle(command: UpdateTemaCommand): Promise<Result<Tema>> {
    const existing = await this.temaRepository.GetById(command.id);
    if (existing.isFailure) {
      return Result.Failure<Tema>(`Tema no encontrado: ${command.id}`);
    }

    const tema = Tema.Hydrate(
      command.id,
      command.materiaId,
      command.slug,
      command.titulo,
      command.bodyMd,
      command.tieneHerramienta,
      command.herramientaRef,
      command.orden,
      existing.value!.createdAt,
    );

    return this.temaRepository.Update(tema);
  }
}
