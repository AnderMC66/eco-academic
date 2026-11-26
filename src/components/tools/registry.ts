import type { ComponentType } from 'react';
import { CalculadoraPIB } from './CalculadoraPIBLazy';
import { QuizMacro } from './QuizMacroLazy';
import { SimuladorHipotesis } from './SimuladorHipotesisLazy';
import { SimuladorKeynesiano } from './SimuladorKeynesianoLazy';

/**
 * Mapea `tema.herramientaRef` (guardado en Supabase) al componente de
 * herramienta interactiva que se embebe dentro de `materias/[slug]`.
 */
export const HERRAMIENTAS_REGISTRY: Record<string, ComponentType> = {
  'calculadora-pib': CalculadoraPIB,
  'quiz-macro': QuizMacro,
  'simulador-hipotesis': SimuladorHipotesis,
  'simulador-keynesiano': SimuladorKeynesiano,
};
