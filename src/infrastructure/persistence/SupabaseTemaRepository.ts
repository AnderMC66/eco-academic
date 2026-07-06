import { ITemaRepository } from '@/domain/interfaces';
import { Tema } from '@/domain/entities/Tema';
import { Result } from '@/domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface TemaRow {
  id: string;
  materia_id: string;
  slug: string;
  titulo: string;
  body_md: string;
  tiene_herramienta: boolean;
  herramienta_ref: string | null;
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabaseTemaRepository implements ITemaRepository {
  private readonly table = 'temas';

  private MapToEntity(row: TemaRow): Tema {
    return Tema.Hydrate(
      row.id,
      row.materia_id,
      row.slug,
      row.titulo,
      row.body_md,
      row.tiene_herramienta,
      row.herramienta_ref,
      row.orden,
      new Date(row.created_at),
      new Date(row.updated_at),
    );
  }

  async GetByMateria(materiaId: string): Promise<Result<Tema[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .select('*')
      .eq('materia_id', materiaId)
      .order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Tema[]>(`Error al listar temas: ${error.message}`);
    }

    return Result.Success((data as TemaRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetById(id: string): Promise<Result<Tema>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Tema>(`Tema no encontrado: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as TemaRow));
  }

  async Create(tema: Tema): Promise<Result<Tema>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: tema.id,
        materia_id: tema.materiaId,
        slug: tema.slug,
        titulo: tema.titulo,
        body_md: tema.bodyMd,
        tiene_herramienta: tema.tieneHerramienta,
        herramienta_ref: tema.herramientaRef,
        orden: tema.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Tema>(`Error al crear tema: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as TemaRow));
  }

  async Update(tema: Tema): Promise<Result<Tema>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        materia_id: tema.materiaId,
        slug: tema.slug,
        titulo: tema.titulo,
        body_md: tema.bodyMd,
        tiene_herramienta: tema.tieneHerramienta,
        herramienta_ref: tema.herramientaRef,
        orden: tema.orden,
      })
      .eq('id', tema.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Tema>(`Error al actualizar tema: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as TemaRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Error al eliminar tema: ${error.message}`);
    }

    return Result.Success<void>(undefined);
  }
}
