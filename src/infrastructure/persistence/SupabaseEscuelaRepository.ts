import { IEscuelaRepository } from '../../domain/interfaces/IEscuelaRepository';
import { Escuela } from '../../domain/entities/Escuela';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface EscuelaRow {
  id: string;
  slug: string;
  nombre: string;
  figuras: string;
  color: string;
  orden: number;
}

export class SupabaseEscuelaRepository implements IEscuelaRepository {
  private readonly table = 'escuelas';

  private MapToEntity(row: EscuelaRow): Escuela {
    return Escuela.Hydrate({
      id: row.id,
      slug: row.slug,
      nombre: row.nombre,
      figuras: row.figuras,
      color: row.color,
      orden: row.orden,
    });
  }

  async GetAll(): Promise<Result<Escuela[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Escuela[]>(`Failed to fetch escuelas: ${error.message}`);
    }

    return Result.Success((data as EscuelaRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetById(id: string): Promise<Result<Escuela>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Escuela>(`Escuela not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as EscuelaRow));
  }

  async Create(escuela: Escuela): Promise<Result<Escuela>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: escuela.id,
        slug: escuela.slug,
        nombre: escuela.nombre,
        figuras: escuela.figuras,
        color: escuela.color,
        orden: escuela.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Escuela>(`Failed to create escuela: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EscuelaRow));
  }

  async Update(escuela: Escuela): Promise<Result<Escuela>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: escuela.slug,
        nombre: escuela.nombre,
        figuras: escuela.figuras,
        color: escuela.color,
        orden: escuela.orden,
      })
      .eq('id', escuela.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Escuela>(`Failed to update escuela: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as EscuelaRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete escuela: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
