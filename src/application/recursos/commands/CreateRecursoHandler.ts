import { IRecursoRepository } from '../../../domain/interfaces/IRecursoRepository';
import { Recurso } from '../../../domain/entities/Recurso';
import { Result } from '../../../domain/common/Result';
import { CreateRecursoCommand } from './CreateRecursoCommand';

export class CreateRecursoHandler {
  constructor(private readonly recursoRepository: IRecursoRepository) {}

  async Handle(command: CreateRecursoCommand): Promise<Result<Recurso>> {
    const recurso = Recurso.Create(command);
    return this.recursoRepository.Create(recurso);
  }
}
