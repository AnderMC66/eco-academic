import { Entity } from '../common/Entity';

export type Direccion = 'up' | 'down' | 'neutral';
export type FuenteIndicador = 'manual' | 'api';

export interface IndicadorProps {
  simbolo: string;
  etiqueta: string;
  valor: string;
  cambio: string;
  direccion: Direccion;
  fuente: FuenteIndicador;
  visibleEnTicker: boolean;
  visibleEnDashboard: boolean;
  orden: number;
}

export class Indicador extends Entity {
  private readonly props: IndicadorProps;

  private constructor(id: string, props: IndicadorProps, updatedAt?: Date) {
    super(id, updatedAt, updatedAt);
    this.props = props;
  }

  public static Create(props: IndicadorProps): Indicador {
    return new Indicador(crypto.randomUUID(), props);
  }

  public static Hydrate(id: string, props: IndicadorProps, updatedAt: Date): Indicador {
    return new Indicador(id, props, updatedAt);
  }

  public get simbolo(): string {
    return this.props.simbolo;
  }

  public get etiqueta(): string {
    return this.props.etiqueta;
  }

  public get valor(): string {
    return this.props.valor;
  }

  public get cambio(): string {
    return this.props.cambio;
  }

  public get direccion(): Direccion {
    return this.props.direccion;
  }

  public get fuente(): FuenteIndicador {
    return this.props.fuente;
  }

  public get visibleEnTicker(): boolean {
    return this.props.visibleEnTicker;
  }

  public get visibleEnDashboard(): boolean {
    return this.props.visibleEnDashboard;
  }

  public get orden(): number {
    return this.props.orden;
  }
}
