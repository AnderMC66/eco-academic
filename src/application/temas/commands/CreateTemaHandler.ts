import { ITemaRepository } from '@/domain/interfaces';
import { Tema } from '@/domain/entities/Tema';
import { Result } from '@/domain/common/Result';
import { CreateTemaCommand } from './CreateTemaCommand';

export class CreateTemaHandler {
  constructor(private readonly temaRepository: ITemaRepository) {}

  async Handle(command: CreateTemaCommand): Promise<Result<Tema>> {
    const tema = Tema.Create(
      command.materiaId,
      command.slug,
      command.titulo,
      command.bodyMd,
      command.tieneHerramienta ?? false,
      command.herramientaRef ?? null,
      command.orden ?? 0,
    );

    return this.temaRepository.Create(tema);
  }
}
