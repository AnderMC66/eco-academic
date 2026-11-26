import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Faltan credenciales de Supabase en .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const nuevasMaterias = [
  {
    slug: 'economia-conductual',
    nombre: 'Economía Conductual',
    descripcion: 'Estudio de cómo la psicología y los sesgos cognitivos afectan las decisiones económicas de las personas. Desafía la noción del "Homo Economicus" perfectamente racional.',
    icono: 'brain',
    color: '#A78BFA',
    orden: 10,
    temas: [
      {
        slug: 'teoria-perspectivas',
        titulo: 'Teoría de las Perspectivas (Prospect Theory)',
        body_md: `## Más allá de la utilidad esperada

Desarrollada por Daniel Kahneman y Amos Tversky en 1979, la **Teoría de las Perspectivas** es la base fundacional de la economía conductual. Desafía el modelo clásico que asume que las personas evalúan sus decisiones económicas basándose en una función de utilidad matemática perfecta.

### Aversión a la pérdida

El hallazgo central de Kahneman y Tversky es que **los seres humanos valoramos las pérdidas y las ganancias de manera asimétrica**. Psicológicamente, perder $100 duele aproximadamente el doble de lo que alegra ganar $100.

> "El miedo a perder motiva más a las personas que la perspectiva de ganar el equivalente."

### Puntos de referencia

Las personas no evalúan su riqueza absoluta, sino los cambios respecto a un punto de referencia. Por ejemplo, si esperabas un aumento salarial de S/ 1000 y solo recibes S/ 500, lo sentirás como una pérdida de S/ 500, no como una ganancia.

**Implicancias en el mundo real:**
- **Inversiones:** Los inversores tienden a mantener acciones perdedoras demasiado tiempo (esperando recuperarse) y venden las ganadoras muy pronto.
- **Marketing:** Es más efectivo decir "Evita perder $50" que "Gana $50".`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 1
      },
      {
        slug: 'sesgos-heuristicas',
        titulo: 'Sesgos Cognitivos y Heurísticas',
        body_md: `## Atajos mentales en la economía

En nuestro día a día no tenemos la capacidad mental ni el tiempo para analizar toda la información disponible antes de comprar algo. Para sobrevivir, el cerebro utiliza **heurísticas** (atajos mentales). Aunque son útiles, a veces conducen a **sesgos cognitivos** (errores sistemáticos de juicio).

### Sesgos más comunes en la economía:

1. **Efecto Anclaje (Anchoring):**
   La tendencia a depender demasiado de la primera pieza de información ofrecida (el "ancla"). Si ves un reloj rebajado de $1000 a $500, te parece una ganga, aunque $500 siga siendo muy caro para un reloj. El $1000 actuó como ancla.

2. **Efecto Dotación (Endowment Effect):**
   Las personas atribuyen más valor a las cosas por el simple hecho de poseerlas. No venderías tu taza de café usada por menos de $10, pero nunca pagarías más de $5 por una igual.

3. **Contabilidad Mental (Mental Accounting):**
   Tratamos el dinero de forma diferente según su procedencia o uso previsto. Por ejemplo, si encontramos $100 en la calle, somos más propensos a gastarlo en algo frívolo que si hubiéramos ganado esos $100 trabajando.`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 2
      },
      {
        slug: 'nudges-arquitectura',
        titulo: 'Nudges (Empujoncitos) y Arquitectura de Decisiones',
        body_md: `## Paternalismo Libertario

Popularizado por Richard Thaler y Cass Sunstein en 2008, un **Nudge** (empujón) es cualquier aspecto de la arquitectura de las decisiones que altera el comportamiento de las personas de manera predecible, **sin prohibir ninguna opción** ni cambiar significativamente sus incentivos económicos.

### El poder de la opción por defecto (Default Option)

Uno de los "nudges" más famosos es el diseño de las donaciones de órganos o los planes de pensiones. 
- En países donde uno *tiene que firmar* para ser donante de órganos (Opt-in), la tasa de donación ronda el 15%.
- En países donde uno *es donante por defecto* y tiene que firmar para **no** serlo (Opt-out), la tasa supera el 90%.

### Arquitectura de Decisiones en la práctica

- **Supermercados:** Colocar frutas a la altura de los ojos y la comida chatarra abajo.
- **Impuestos:** Enviar cartas que dicen "El 90% de tus vecinos ya pagó sus impuestos", aprovechando el sesgo de conformidad social.
- **Suscripciones:** Hacer que sea fácil suscribirse con un clic, pero requerir una llamada telefónica para cancelar (un "nudge" oscuro o *sludge*).`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 3
      }
    ]
  },
  {
    slug: 'finanzas-publicas',
    nombre: 'Finanzas Públicas',
    descripcion: 'Análisis de la intervención del Estado en la economía, incluyendo el gasto público, los impuestos, el déficit fiscal y la deuda soberana.',
    icono: 'landmark',
    color: '#00C8E8',
    orden: 11,
    temas: [
      {
        slug: 'gasto-publico',
        titulo: 'El Presupuesto del Estado y Gasto Público',
        body_md: `## ¿En qué gasta el Estado?

El **Presupuesto Público** es el instrumento mediante el cual el gobierno asigna recursos para cumplir sus funciones. Las finanzas públicas estudian cómo el Estado recauda ingresos y cómo los gasta para maximizar el bienestar social.

### Tipos de Gasto Público

1. **Gasto Corriente:** Destinado a las operaciones diarias del Estado. Incluye salarios de funcionarios (policías, médicos, maestros), compra de bienes y servicios básicos, y pago de pensiones.
2. **Gasto de Capital (Inversión):** Destinado a incrementar la capacidad productiva del país. Incluye la construcción de carreteras, hospitales, colegios y redes de fibra óptica.
3. **Servicio de la Deuda:** El pago de intereses y amortización del capital que el Estado pidió prestado en el pasado.

### La regla de oro fiscal
Muchos economistas recomiendan que el Estado solo debe endeudarse para financiar **Gastos de Capital** (que generarán retornos futuros), pero que el **Gasto Corriente** debe financiarse íntegramente con los ingresos permanentes (impuestos).`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 1
      },
      {
        slug: 'impuestos-tipos',
        titulo: 'Los Impuestos: ¿Quién paga la cuenta?',
        body_md: `## La estructura tributaria

Para financiar el gasto público, el Estado necesita recaudar impuestos. La teoría económica clasifica los impuestos según cómo impactan a los diferentes niveles de ingresos de la población.

### 1. Impuestos Progresivos
Aquel donde la tasa impositiva aumenta a medida que aumenta la base imponible. **Quien gana más, paga un porcentaje mayor de su ingreso.**
- *Ejemplo:* El Impuesto a la Renta (IR) a las personas naturales, que suele tener tramos (escalas) que cobran más porcentaje a los sueldos más altos.

### 2. Impuestos Regresivos
Aquel donde la carga impositiva representa un porcentaje mayor del ingreso para las personas de menores recursos que para las de mayores recursos.
- *Ejemplo:* El Impuesto General a las Ventas (IGV / IVA). Si el IGV es 18%, una familia pobre que gasta todo su sueldo en consumo termina pagando 18% de su ingreso en impuestos. Un millonario que solo consume una fracción de su ingreso, paga proporcionalmente mucho menos.

### 3. Impuestos Proporcionales (Flat Tax)
Aplica la misma tasa porcentual a todos, sin importar su nivel de ingresos.

Un sistema tributario moderno busca ser, en su conjunto, **progresivo** para ayudar a redistribuir la riqueza.`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 2
      }
    ]
  },
  {
    slug: 'dinero-y-banca',
    nombre: 'Dinero y Banca',
    descripcion: 'Exploración del sistema monetario, la creación de dinero, el rol de los Bancos Centrales y los mecanismos de la inflación.',
    icono: 'banknote',
    color: '#00C47A',
    orden: 12,
    temas: [
      {
        slug: 'creacion-dinero',
        titulo: '¿Qué es el dinero y cómo se crea?',
        body_md: `## Funciones del dinero

En la economía moderna, el dinero no está respaldado por oro ni plata (dinero fiduciario o *fiat*), sino por la confianza en la autoridad que lo emite.

Para que algo sea considerado dinero, debe cumplir 3 funciones:
1. **Medio de cambio:** Aceptado por todos para comprar y vender.
2. **Unidad de cuenta:** Sirve para fijar precios y llevar registros contables.
3. **Depósito de valor:** Conserva su poder adquisitivo a través del tiempo.

### El multiplicador bancario (Cómo crean dinero los bancos)

A diferencia de la creencia popular, **el Banco Central no es el único que "imprime" dinero**. Los bancos comerciales privados crean la mayor parte del dinero en la economía mediante el otorgamiento de créditos.

Cuando depositas S/ 1000 en el banco, este está obligado a guardar solo una fracción (ej. 10%, llamado *encaje legal* o *reserva fraccionaria*). Los S/ 900 restantes se prestan a otra persona. Ese dinero prestado se gastará y terminará depositado en otro banco, que volverá a prestar el 90%. Así, los S/ 1000 originales pueden multiplicar la oferta monetaria total en la economía.`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 1
      },
      {
        slug: 'banco-central',
        titulo: 'El Banco Central y la Política Monetaria',
        body_md: `## El guardián de la moneda

El **Banco Central** (como el BCRP en Perú, la FED en EE.UU. o el BCE en Europa) es la autoridad máxima encargada de gestionar la moneda, la oferta monetaria y las tasas de interés. Su objetivo principal suele ser **mantener la estabilidad de precios (controlar la inflación)**.

### Herramientas de la Política Monetaria

1. **La Tasa de Interés de Referencia:** Es el costo al que el Banco Central le presta dinero a los bancos comerciales. Si el BCRP *sube* la tasa, los bancos encarecen sus créditos al público, lo que enfría la economía y frena la inflación. Si la *baja*, los créditos se abaratan, estimulando el consumo y la inversión.
2. **El Encaje Legal:** Es el porcentaje de los depósitos que los bancos no pueden prestar. Subir el encaje retira dinero de circulación.
3. **Operaciones de Mercado Abierto:** Compra y venta de bonos del Estado para inyectar o retirar liquidez del mercado.

La política monetaria expansiva busca acelerar la economía, mientras que la contractiva busca frenar el sobrecalentamiento.`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 2
      }
    ]
  },
  {
    slug: 'comercio-internacional',
    nombre: 'Comercio Internacional',
    descripcion: 'Cómo y por qué los países comercian entre sí. Ventajas comparativas, proteccionismo, aranceles y la balanza de pagos.',
    icono: 'globe',
    color: '#F0A500',
    orden: 13,
    temas: [
      {
        slug: 'ventaja-comparativa',
        titulo: 'Ventaja Absoluta vs Ventaja Comparativa',
        body_md: `## ¿Por qué comercian los países?

### Ventaja Absoluta (Adam Smith)
Un país tiene ventaja absoluta si puede producir un bien usando menos recursos que otro país. Adam Smith propuso que los países debían exportar aquello en lo que eran mejores produciendo. Pero, ¿qué pasa si un país (País A) es mejor en *todo* que el País B? ¿Deberían dejar de comerciar?

### Ventaja Comparativa (David Ricardo)
David Ricardo resolvió esta paradoja. Demostró que el comercio beneficia a **ambos países** incluso si uno es superior produciendo todos los bienes. La clave es el **costo de oportunidad**. 

Un país tiene ventaja comparativa en la producción de un bien si puede producirlo a un costo de oportunidad *menor* que otro país. En lugar de producir de todo, un país debe especializarse en lo que hace *relativamente* mejor, y luego intercambiar. 

Esta es la base teórica matemática que demuestra por qué la globalización y el libre comercio pueden aumentar la riqueza neta del mundo.`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 1
      },
      {
        slug: 'proteccionismo-aranceles',
        titulo: 'Aranceles y Proteccionismo',
        body_md: `## Barreras al comercio

A pesar de que el libre comercio maximiza la riqueza global, los países a menudo implementan medidas proteccionistas para defender a sus industrias locales de la competencia extranjera.

### Instrumentos del proteccionismo:
1. **Aranceles (Tariffs):** Es un impuesto directo sobre los bienes importados. Encarece el producto extranjero para que el consumidor prefiera el nacional.
2. **Cuotas:** Un límite físico a la cantidad de un producto que puede importarse (por ejemplo, "solo se pueden importar 10,000 toneladas de arroz").
3. **Subsidios a la exportación:** Dinero que el Estado le da a las empresas locales para que puedan vender más barato en el extranjero.

### ¿Quién gana y quién pierde con un arancel?
- **Ganan:** Los productores locales (pueden vender más y a mayor precio) y el Gobierno (recauda impuestos).
- **Pierden:** Los consumidores locales (tienen que pagar un precio más alto) y la eficiencia económica general (se crea una "pérdida de eficiencia" o *deadweight loss* porque recursos que podrían usarse en industrias eficientes se mantienen en industrias ineficientes).`,
        tiene_herramienta: false,
        herramienta_ref: null,
        orden: 2
      }
    ]
  }
];

async function seedTheory() {
  console.log("Iniciando inyección de teoría económica...");
  
  for (const materia of nuevasMaterias) {
    // 1. Verificar si la materia ya existe
    const { data: existente } = await supabase
      .from('materias')
      .select('id')
      .eq('slug', materia.slug)
      .single();
      
    let materiaId;

    if (existente) {
      console.log(`La materia ${materia.slug} ya existe. Usando ID: ${existente.id}`);
      materiaId = existente.id;
    } else {
      materiaId = randomUUID();
      const { error } = await supabase.from('materias').insert({
        id: materiaId,
        slug: materia.slug,
        nombre: materia.nombre,
        descripcion: materia.descripcion,
        icono: materia.icono,
        color: materia.color,
        orden: materia.orden
      });
      
      if (error) {
        console.error(`Error insertando materia ${materia.nombre}:`, error);
        continue;
      }
      console.log(`✅ Materia insertada: ${materia.nombre}`);
    }

    // 2. Insertar temas
    for (const tema of materia.temas) {
      const { data: temaExistente } = await supabase
        .from('temas')
        .select('id')
        .eq('materia_id', materiaId)
        .eq('slug', tema.slug)
        .single();

      if (temaExistente) {
        console.log(`  - El tema ${tema.slug} ya existe.`);
      } else {
        const { error: temaError } = await supabase.from('temas').insert({
          id: randomUUID(),
          materia_id: materiaId,
          slug: tema.slug,
          titulo: tema.titulo,
          body_md: tema.body_md,
          tiene_herramienta: tema.tiene_herramienta,
          herramienta_ref: tema.herramienta_ref,
          orden: tema.orden
        });

        if (temaError) {
          console.error(`  ❌ Error insertando tema ${tema.titulo}:`, temaError);
        } else {
          console.log(`  ✅ Tema insertado: ${tema.titulo}`);
        }
      }
    }
  }
  
  console.log("¡Inyección completada! Revalidando tags...");
  // Este script escribe directo en Supabase, saltándose las API routes, así
  // que nada invalida los tags de caché de `use cache`: las páginas públicas
  // seguirán sirviendo la copia anterior hasta que expire su cacheLife.
  //
  // Antes aquí se llamaba a `/api/revalidate?tag=...`, un endpoint que no
  // existe en el proyecto: las dos peticiones devolvían 404 y el catch se las
  // tragaba, así que parecía que la revalidación funcionaba.
  console.log(
    'Contenido insertado. La caché NO se ha invalidado: vuelve a desplegar, o edita y guarda ' +
      'cualquier registro desde /dashboard para que su route handler dispare revalidateTag.',
  );
}

seedTheory();
