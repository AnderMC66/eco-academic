import { CategoriaRecurso } from '../../../domain/entities/CategoriaRecurso';
import { Recurso } from '../../../domain/entities/Recurso';

export type GetRecursosQuery = Record<string, never>;

export interface RecursosPorCategoria {
  categoria: CategoriaRecurso;
  recursos: Recurso[];
}
