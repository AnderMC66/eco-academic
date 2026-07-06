import { Entity } from '../common/Entity';

export class Materia extends Entity<string> {
  public readonly slug: string;
  public readonly nombre: string;
  public readonly descripcion: string;
  public readonly icono: string;
  public readonly color: string;
  public readonly orden: number;

  private constructor(
    id: string,
    slug: string,
    nombre: string,
    descripcion: string,
    icono: string,
    color: string,
    orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
    this.slug = slug;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.icono = icono;
    this.color = color;
    this.orden = orden;
  }

  public static Create(
    slug: string,
    nombre: string,
    descripcion: string,
    icono: string,
    color: string,
    orden: number,
  ): Materia {
    return new Materia(crypto.randomUUID(), slug, nombre, descripcion, icono, color, orden);
  }

  public static Hydrate(
    id: string,
    slug: string,
    nombre: string,
    descripcion: string,
    icono: string,
    color: string,
    orden: number,
    createdAt?: Date,
    updatedAt?: Date,
  ): Materia {
    return new Materia(id, slug, nombre, descripcion, icono, color, orden, createdAt, updatedAt);
  }
}
