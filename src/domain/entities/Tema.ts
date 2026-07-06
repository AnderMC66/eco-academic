import { Entity } from '../common/Entity';

export class Tema extends Entity<string> {
  public readonly materiaId: string;
  public readonly slug: string;
  public readonly titulo: string;
  public readonly bodyMd: string;
  public readonly tieneHerramienta: boolean;
  public readonly herramientaRef: string | null;
  public readonly orden: number;

  private constructor(
    id: string,
    materiaId: string,
    slug: string,
    titulo: string,
    bodyMd: string,
    tieneHerramienta: boolean,
    herramientaRef: string | null,
    orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this.materiaId = materiaId;
    this.slug = slug;
    this.titulo = titulo;
    this.bodyMd = bodyMd;
    this.tieneHerramienta = tieneHerramienta;
    this.herramientaRef = herramientaRef;
    this.orden = orden;
  }

  public static Create(
    materiaId: string,
    slug: string,
    titulo: string,
    bodyMd: string,
    tieneHerramienta: boolean,
    herramientaRef: string | null,
    orden: number,
  ): Tema {
    return new Tema(crypto.randomUUID(), materiaId, slug, titulo, bodyMd, tieneHerramienta, herramientaRef, orden);
  }

  public static Hydrate(
    id: string,
    materiaId: string,
    slug: string,
    titulo: string,
    bodyMd: string,
    tieneHerramienta: boolean,
    herramientaRef: string | null,
    orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ): Tema {
    return new Tema(
      id,
      materiaId,
      slug,
      titulo,
      bodyMd,
      tieneHerramienta,
      herramientaRef,
      orden,
      createdAt,
      updatedAt,
    );
  }
}
