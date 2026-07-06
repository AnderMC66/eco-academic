import { IMateriaRepository } from '@/domain/interfaces';
import { Materia } from '@/domain/entities/Materia';
import { Result } from '@/domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface MateriaRow {
  id: string;
  slug: string;
  nombre: string;
  descripcion: string;
  icono: string;
  color: string;
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabaseMateriaRepository implements IMateriaRepository {
  private readonly table = 'materias';

  private MapToEntity(row: MateriaRow): Materia {
    return Materia.Hydrate(
      row.id,
      row.slug,
      row.nombre,
      row.descripcion,
      row.icono,
      row.color,
      row.orden,
      new Date(row.created_at),
      new Date(row.updated_at),
    );
  }

  async GetAll(): Promise<Result<Materia[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<Materia[]>(`Error al listar materias: ${error.message}`);
    }

    return Result.Success((data as MateriaRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetBySlug(slug: string): Promise<Result<Materia>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('slug', slug).single();

    if (error || !data) {
      return Result.Failure<Materia>(`Materia no encontrada: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as MateriaRow));
  }

  async GetById(id: string): Promise<Result<Materia>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<Materia>(`Materia no encontrada: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as MateriaRow));
  }

  async Create(materia: Materia): Promise<Result<Materia>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: materia.id,
        slug: materia.slug,
        nombre: materia.nombre,
        descripcion: materia.descripcion,
        icono: materia.icono,
        color: materia.color,
        orden: materia.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<Materia>(`Error al crear materia: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as MateriaRow));
  }

  async Update(materia: Materia): Promise<Result<Materia>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: materia.slug,
        nombre: materia.nombre,
        descripcion: materia.descripcion,
        icono: materia.icono,
        color: materia.color,
        orden: materia.orden,
      })
      .eq('id', materia.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<Materia>(`Error al actualizar materia: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as MateriaRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Error al eliminar materia: ${error.message}`);
    }

    return Result.Success<void>(undefined);
  }
}
