import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';
import { UpdateMateriaCommand } from './UpdateMateriaCommand';

export class UpdateMateriaHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(command: UpdateMateriaCommand): Promise<Result<Materia>> {
    const existing = await this.materiaRepository.GetById(command.id);
    if (existing.isFailure) {
      return Result.Failure<Materia>(`Materia no encontrada: ${command.id}`);
    }

    const materia = Materia.Hydrate(
      command.id,
      command.slug,
      command.nombre,
      command.descripcion,
      command.icono,
      command.color,
      command.orden,
      existing.value!.createdAt,
    );

    return this.materiaRepository.Update(materia);
  }
}
