import type {
  IMateriaRepository,
  ITemaRepository,
  IEconomistaRepository,
  ICasoPeruRepository,
  IPensamientoEventoRepository,
  IIndicadorRepository,
  IEscuelaRepository,
  IEscenarioRepository,
  IEscenarioRespuestaRepository,
  ICategoriaRecursoRepository,
  IRecursoRepository,
  IConfigRepository,
} from '@/domain/interfaces';
import { SupabaseMateriaRepository } from './persistence/SupabaseMateriaRepository';
import { SupabaseTemaRepository } from './persistence/SupabaseTemaRepository';
import { SupabaseEconomistaRepository } from './persistence/SupabaseEconomistaRepository';
import { SupabaseCasoPeruRepository } from './persistence/SupabaseCasoPeruRepository';
import { SupabasePensamientoEventoRepository } from './persistence/SupabasePensamientoEventoRepository';
import { SupabaseIndicadorRepository } from './persistence/SupabaseIndicadorRepository';
import { SupabaseEscuelaRepository } from './persistence/SupabaseEscuelaRepository';
import { SupabaseEscenarioRepository } from './persistence/SupabaseEscenarioRepository';
import { SupabaseEscenarioRespuestaRepository } from './persistence/SupabaseEscenarioRespuestaRepository';
import { SupabaseCategoriaRecursoRepository } from './persistence/SupabaseCategoriaRecursoRepository';
import { SupabaseRecursoRepository } from './persistence/SupabaseRecursoRepository';
import { SupabaseConfigRepository } from './persistence/SupabaseConfigRepository';

export interface IServiceProvider {
  materiaRepository: IMateriaRepository;
  temaRepository: ITemaRepository;
  economistaRepository: IEconomistaRepository;
  casoPeruRepository: ICasoPeruRepository;
  pensamientoEventoRepository: IPensamientoEventoRepository;
  indicadorRepository: IIndicadorRepository;
  escuelaRepository: IEscuelaRepository;
  escenarioRepository: IEscenarioRepository;
  escenarioRespuestaRepository: IEscenarioRespuestaRepository;
  categoriaRecursoRepository: ICategoriaRecursoRepository;
  recursoRepository: IRecursoRepository;
  configRepository: IConfigRepository;
}

let serviceProvider: IServiceProvider | null = null;

export function GetServiceProvider(): IServiceProvider {
  if (!serviceProvider) {
    serviceProvider = {
      materiaRepository: new SupabaseMateriaRepository(),
      temaRepository: new SupabaseTemaRepository(),
      economistaRepository: new SupabaseEconomistaRepository(),
      casoPeruRepository: new SupabaseCasoPeruRepository(),
      pensamientoEventoRepository: new SupabasePensamientoEventoRepository(),
      indicadorRepository: new SupabaseIndicadorRepository(),
      escuelaRepository: new SupabaseEscuelaRepository(),
      escenarioRepository: new SupabaseEscenarioRepository(),
      escenarioRespuestaRepository: new SupabaseEscenarioRespuestaRepository(),
      categoriaRecursoRepository: new SupabaseCategoriaRecursoRepository(),
      recursoRepository: new SupabaseRecursoRepository(),
      configRepository: new SupabaseConfigRepository(),
    };
  }
  return serviceProvider;
}
