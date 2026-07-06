import { ICategoriaRecursoRepository } from '../../domain/interfaces/ICategoriaRecursoRepository';
import { CategoriaRecurso } from '../../domain/entities/CategoriaRecurso';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface CategoriaRecursoRow {
  id: string;
  slug: string;
  nombre: string;
  icono: string;
  orden: number;
}

export class SupabaseCategoriaRecursoRepository implements ICategoriaRecursoRepository {
  private readonly table = 'categorias_recursos';

  private MapToEntity(row: CategoriaRecursoRow): CategoriaRecurso {
    return CategoriaRecurso.Hydrate({
      id: row.id,
      slug: row.slug,
      nombre: row.nombre,
      icono: row.icono,
      orden: row.orden,
    });
  }

  async GetAll(): Promise<Result<CategoriaRecurso[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<CategoriaRecurso[]>(`Failed to fetch categorias_recursos: ${error.message}`);
    }

    return Result.Success((data as CategoriaRecursoRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetById(id: string): Promise<Result<CategoriaRecurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<CategoriaRecurso>(`CategoriaRecurso not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as CategoriaRecursoRow));
  }

  async Create(categoria: CategoriaRecurso): Promise<Result<CategoriaRecurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: categoria.id,
        slug: categoria.slug,
        nombre: categoria.nombre,
        icono: categoria.icono,
        orden: categoria.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<CategoriaRecurso>(`Failed to create categoria_recurso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as CategoriaRecursoRow));
  }

  async Update(categoria: CategoriaRecurso): Promise<Result<CategoriaRecurso>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: categoria.slug,
        nombre: categoria.nombre,
        icono: categoria.icono,
        orden: categoria.orden,
      })
      .eq('id', categoria.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<CategoriaRecurso>(`Failed to update categoria_recurso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as CategoriaRecursoRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete categoria_recurso: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
