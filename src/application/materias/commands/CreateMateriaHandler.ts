import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';
import { CreateMateriaCommand } from './CreateMateriaCommand';

export class CreateMateriaHandler {
  constructor(private readonly materiaRepository: IMateriaRepository) {}

  async Handle(command: CreateMateriaCommand): Promise<Result<Materia>> {
    const existing = await this.materiaRepository.GetBySlug(command.slug);
    if (existing.isSuccess) {
      return Result.Failure<Materia>(`Ya existe una materia con slug '${command.slug}'`);
    }

    const materia = Materia.Create(
      command.slug,
      command.nombre,
      command.descripcion,
      command.icono,
      command.color,
      command.orden ?? 0,
    );

    return this.materiaRepository.Create(materia);
  }
}
