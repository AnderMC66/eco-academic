import type { ComponentType } from 'react';
import { CalculadoraPIB } from './CalculadoraPIBLazy';
import { QuizMacro } from './QuizMacroLazy';
import { SimuladorHipotesis } from './SimuladorHipotesisLazy';

/**
 * Mapea `tema.herramientaRef` (guardado en Supabase) al componente de
 * herramienta interactiva que se embebe dentro de `materias/[slug]`.
 *
 * Todas las entradas apuntan a la variante diferida: este modulo lo importa
 * un Server Component, asi que cualquier import estatico aqui acaba en el
 * bundle de TODAS las paginas de materia, tengan herramienta o no.
 */
export const HERRAMIENTAS_REGISTRY: Record<string, ComponentType> = {
  'calculadora-pib': CalculadoraPIB,
  'quiz-macro': QuizMacro,
  'simulador-hipotesis': SimuladorHipotesis,
};
