import { ICasoPeruRepository } from '../../domain/interfaces/ICasoPeruRepository';
import { CasoPeru } from '../../domain/entities/CasoPeru';
import { Result } from '../../domain/common/Result';
import { CreateServerSupabaseClient } from '../supabase/SupabaseClient';

interface CasoPeruRow {
  id: string;
  slug: string;
  icono: string;
  eyebrow: string;
  titulo: string;
  cuerpo_md: string;
  concepto_aplicado: string;
  pregunta: string;
  orden: number;
  created_at: string;
  updated_at: string;
}

export class SupabaseCasoPeruRepository implements ICasoPeruRepository {
  private readonly table = 'casos_peru';

  private MapToEntity(row: CasoPeruRow): CasoPeru {
    return CasoPeru.Hydrate(
      row.id,
      {
        slug: row.slug,
        icono: row.icono,
        eyebrow: row.eyebrow,
        titulo: row.titulo,
        cuerpoMd: row.cuerpo_md,
        conceptoAplicado: row.concepto_aplicado,
        pregunta: row.pregunta,
        orden: row.orden,
      },
      new Date(row.created_at),
      new Date(row.updated_at),
    );
  }

  async GetAll(): Promise<Result<CasoPeru[]>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').order('orden', { ascending: true });

    if (error) {
      return Result.Failure<CasoPeru[]>(`Failed to fetch casos_peru: ${error.message}`);
    }

    return Result.Success((data as CasoPeruRow[]).map((row) => this.MapToEntity(row)));
  }

  async GetBySlug(slug: string): Promise<Result<CasoPeru>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('slug', slug).single();

    if (error || !data) {
      return Result.Failure<CasoPeru>(`Caso '${slug}' not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as CasoPeruRow));
  }

  async GetById(id: string): Promise<Result<CasoPeru>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client.from(this.table).select('*').eq('id', id).single();

    if (error || !data) {
      return Result.Failure<CasoPeru>(`Caso not found: ${error?.message ?? 'unknown error'}`);
    }

    return Result.Success(this.MapToEntity(data as CasoPeruRow));
  }

  async Create(caso: CasoPeru): Promise<Result<CasoPeru>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .insert({
        id: caso.id,
        slug: caso.slug,
        icono: caso.icono,
        eyebrow: caso.eyebrow,
        titulo: caso.titulo,
        cuerpo_md: caso.cuerpoMd,
        concepto_aplicado: caso.conceptoAplicado,
        pregunta: caso.pregunta,
        orden: caso.orden,
      })
      .select()
      .single();

    if (error) {
      return Result.Failure<CasoPeru>(`Failed to create caso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as CasoPeruRow));
  }

  async Update(caso: CasoPeru): Promise<Result<CasoPeru>> {
    const client = CreateServerSupabaseClient();
    const { data, error } = await client
      .from(this.table)
      .update({
        slug: caso.slug,
        icono: caso.icono,
        eyebrow: caso.eyebrow,
        titulo: caso.titulo,
        cuerpo_md: caso.cuerpoMd,
        concepto_aplicado: caso.conceptoAplicado,
        pregunta: caso.pregunta,
        orden: caso.orden,
      })
      .eq('id', caso.id)
      .select()
      .single();

    if (error) {
      return Result.Failure<CasoPeru>(`Failed to update caso: ${error.message}`);
    }

    return Result.Success(this.MapToEntity(data as CasoPeruRow));
  }

  async Delete(id: string): Promise<Result<void>> {
    const client = CreateServerSupabaseClient();
    const { error } = await client.from(this.table).delete().eq('id', id);

    if (error) {
      return Result.Failure<void>(`Failed to delete caso: ${error.message}`);
    }

    return Result.Success(undefined);
  }
}
