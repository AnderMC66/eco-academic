import { Entity } from '../common/Entity';
import type { Escuela } from '../enums/Escuela';

export interface FiguraPensamiento {
  nombre: string;
  economista_slug?: string;
}

export interface PensamientoEventoProps {
  escuela: Escuela;
  periodo: string;
  titulo: string;
  cuerpoMd: string;
  cita?: string | null;
  figuras: FiguraPensamiento[];
  orden: number;
}

export class PensamientoEvento extends Entity {
  private readonly props: PensamientoEventoProps;

  private constructor(id: string, props: PensamientoEventoProps, createdAt?: Date, updatedAt?: Date) {
    super(id, createdAt, updatedAt);
    this.props = props;
  }

  public static Create(props: PensamientoEventoProps): PensamientoEvento {
    return new PensamientoEvento(crypto.randomUUID(), props);
  }

  public static Hydrate(
    id: string,
    props: PensamientoEventoProps,
    createdAt: Date,
    updatedAt: Date,
  ): PensamientoEvento {
    return new PensamientoEvento(id, props, createdAt, updatedAt);
  }

  public get escuela(): Escuela {
    return this.props.escuela;
  }

  public get periodo(): string {
    return this.props.periodo;
  }

  public get titulo(): string {
    return this.props.titulo;
  }

  public get cuerpoMd(): string {
    return this.props.cuerpoMd;
  }

  public get cita(): string | null | undefined {
    return this.props.cita;
  }

  public get figuras(): FiguraPensamiento[] {
    return this.props.figuras;
  }

  public get orden(): number {
    return this.props.orden;
  }
}
