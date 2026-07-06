import { Entity } from '../common/Entity';
import { Escuela } from '../enums/Escuela';

export interface EconomistaProps {
  slug: string;
  nombre: string;
  anioNacimiento?: number | null;
  anioFallecimiento?: number | null;
  pais?: string | null;
  escuela: Escuela;
  fotoUrl?: string | null;
  cita?: string | null;
  citaAutor?: string | null;
  biografiaMd: string;
  aportes: string[];
  obras: string[];
  orden: number;
}

export class Economista extends Entity {
  private constructor(
    id: string,
    private readonly props: EconomistaProps,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    super(id, createdAt, updatedAt);
  }

  public static Create(props: EconomistaProps): Economista {
    return new Economista(crypto.randomUUID(), props);
  }

  public static Hydrate(
    id: string,
    props: EconomistaProps,
    createdAt: Date,
    updatedAt: Date,
  ): Economista {
    return new Economista(id, props, createdAt, updatedAt);
  }

  public get slug(): string {
    return this.props.slug;
  }

  public get nombre(): string {
    return this.props.nombre;
  }

  public get anioNacimiento(): number | null | undefined {
    return this.props.anioNacimiento;
  }

  public get anioFallecimiento(): number | null | undefined {
    return this.props.anioFallecimiento;
  }

  public get pais(): string | null | undefined {
    return this.props.pais;
  }

  public get escuela(): Escuela {
    return this.props.escuela;
  }

  public get fotoUrl(): string | null | undefined {
    return this.props.fotoUrl;
  }

  public get cita(): string | null | undefined {
    return this.props.cita;
  }

  public get citaAutor(): string | null | undefined {
    return this.props.citaAutor;
  }

  public get biografiaMd(): string {
    return this.props.biografiaMd;
  }

  public get aportes(): string[] {
    return this.props.aportes;
  }

  public get obras(): string[] {
    return this.props.obras;
  }

  public get orden(): number {
    return this.props.orden;
  }
}
