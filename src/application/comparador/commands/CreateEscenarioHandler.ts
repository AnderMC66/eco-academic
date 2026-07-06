import { IEscenarioRepository } from '../../../domain/interfaces/IEscenarioRepository';
import { Escenario } from '../../../domain/entities/Escenario';
import { Result } from '../../../domain/common/Result';
import { CreateEscenarioCommand } from './CreateEscenarioCommand';

export class CreateEscenarioHandler {
  constructor(private readonly escenarioRepository: IEscenarioRepository) {}

  async Handle(command: CreateEscenarioCommand): Promise<Result<Escenario>> {
    const escenario = Escenario.Create(command);
    return this.escenarioRepository.Create(escenario);
  }
}
