import { ICategoriaRecursoRepository } from '../../../domain/interfaces/ICategoriaRecursoRepository';
import { CategoriaRecurso } from '../../../domain/entities/CategoriaRecurso';
import { Result } from '../../../domain/common/Result';

export class GetCategoriasRecursosHandler {
  constructor(private readonly categoriaRecursoRepository: ICategoriaRecursoRepository) {}

  async Handle(): Promise<Result<CategoriaRecurso[]>> {
    const result = await this.categoriaRecursoRepository.GetAll();
    if (result.isFailure) return Result.Failure(result.error!);

    const ordenadas = [...result.value!].sort((a, b) => a.orden - b.orden);
    return Result.Success(ordenadas);
  }
}
