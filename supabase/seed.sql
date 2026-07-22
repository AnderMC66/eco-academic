-- Datos de referencia para `supabase db reset` en desarrollo local.
-- Generado por scripts/migrate/generate-seed.mjs a partir del contenido
-- del sitio estático legado (../economia-academica). No editar a mano:
-- volver a correr `node scripts/migrate/generate-seed.mjs` tras cambiar
-- los extractores.

insert into public.materias (id, slug, nombre, descripcion, icono, color, orden)
values
  ('d8292d94-8e8f-4ba7-82ca-998d21a8e652', 'macroeconomia', 'Macroeconomía', 'Entendiendo la economía a escala nacional y global', 'trending-up', '#00C8E8', 0),
  ('33aea038-cef6-4213-b4d2-7cf7723d9358', 'microeconomia', 'Microeconomía', 'Decisiones individuales y de empresas', 'scale', '#00C47A', 1),
  ('2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'estadistica', 'Estadística', 'Métodos estadísticos aplicados a la economía', 'chart-bar', '#A78BFA', 2),
  ('48a15793-6a4e-4670-8a74-381dcdb78d82', 'matematicas', 'Matemáticas', 'Herramientas matemáticas para el análisis económico', 'sigma', '#F0A500', 3),
  ('398d9827-cb9e-4c35-b013-04f279737508', 'economia-politica', 'Economía Política', 'Sistemas económicos, regulación y desarrollo', 'landmark', '#34D399', 4);

insert into public.temas (id, materia_id, slug, titulo, body_md, tiene_herramienta, herramienta_ref, orden)
values
  ('81ac4220-cde4-48f2-95b4-cf7f00eaa079', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'producto-interno-bruto-pib', 'Producto Interno Bruto (PIB)', '**¿Qué es?** Valor total de todos los bienes y servicios finales producidos en un país durante un período determinado (generalmente un año o un trimestre).

```
PIB = C + I + G + (X - M)
```

- **C (Consumo):** 60-70% del PIB — gasto de las familias en bienes y servicios.
- **I (Inversión):** 15-25% del PIB — compra de maquinaria, construcción, inventarios.
- **G (Gasto público):** 15-20% del PIB — gobierno central y local.
- **X - M (Exportaciones netas):** Exportaciones menos importaciones.

**Tres métodos de cálculo equivalentes:** gasto (C+I+G+X-M), ingreso (salarios+rentas+intereses+ganancias), valor agregado (ventas − insumos).

**PIB nominal vs real:** nominal usa precios corrientes, real usa precios constantes (ajusta por inflación). El **deflactor del PIB** = (nominal/real) × 100.

**PIB per cápita:** PIB total / población. Indicador aproximado del nivel de vida.

**Limitaciones:** no contabiliza informalidad (~20% del PIB en Perú), no mide distribución, ignora externalidades y trabajo no remunerado.

> **Contexto Peruano: La Informalidad y el PIB**
>
> Cerca del 70% del empleo en el Perú es informal. Desde pequeños talleres hasta comercio ambulatorio, gran parte no se registra oficialmente en el cálculo del PIB. Esto hace que medir el tamaño real de nuestra economía sea un gran reto para las autoridades.', true, 'calculadora-pib', 0),
  ('e74c0934-1738-41eb-8544-26257e6aa025', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'inflacion', 'Inflación', '**¿Qué es?** Aumento sostenido y generalizado del nivel de precios de una economía.

**Causas:** por demanda (exceso de gasto), por costos (petróleo, salarios), monetaria (emisión excesiva), inercial (expectativas).

**Medición:** IPC (canasta familiar), deflactor del PIB, IPP (precios al productor). Inflación subyacente excluye alimentos y energía volátiles.

**Tipos:** moderada (<10%), galopante (10-50% mensual), hiperinflación (>50% mensual — Zimbabwe 2008: 79.6 mil millones %).

**Curva de Phillips:** relación inversa a corto plazo entre inflación y desempleo; a largo plazo es vertical.

> **Caso de Estudio: La Hiperinflación Peruana**
>
> Entre 1988 y 1990 el Perú superó el 7,000% anual de inflación. La emisión masiva de Intis para financiar el déficit público provocó que los precios subieran diariamente. Hoy, gracias al BCRP autónomo, la meta es 2% ± 1% anual.', false, null, 1),
  ('7fab47a9-d266-486a-ad21-e83333f3c1ed', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'desempleo', 'Desempleo', '**¿Qué es?** Personas en edad de trabajar (PEA) que buscan empleo activamente pero no lo encuentran.

**Tasa de desempleo:** (Desempleados / PEA) × 100.

**Tipos:** friccional (entre empleos, normal ~2-3%), estructural (desajuste habilidades), cíclico (recesiones), estacional (agricultura, turismo).

**NAIRU:** tasa que no acelera la inflación (tasa natural = friccional + estructural).

**Ley de Okun:** por cada 1% que el desempleo supera la tasa natural, el PIB cae ~2%.

**Subempleo:** trabajadores que laboran menos horas de las deseadas o en empleos por debajo de su calificación.

> **Dato: Empleo en Perú**
>
> La PEA en Perú es de aproximadamente 18 millones de personas. La tasa de desempleo ronda el 6-7%, pero el subempleo afecta a más del 40% de trabajadores. La informalidad laboral supera el 70%.', false, null, 2),
  ('08de4044-2992-4693-a204-ceb69d792c57', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'politica-fiscal', 'Política Fiscal', '**¿Qué es?** Uso del gasto público y los impuestos para influir en la actividad económica.

**Expansiva:** + gasto o − impuestos → estimula la demanda → + PIB y empleo (en recesiones).

**Contractiva:** − gasto o + impuestos → frena la demanda → controla inflación.

```
Multiplicador = 1 / (1 - PMC)
```

**Multiplicador fiscal:** cada sol de gasto genera más de un sol de actividad. Con PMC=0.8, el multiplicador es 5. En la práctica es 1.5–2.5 por fugas.

**Estabilizadores automáticos:** impuestos progresivos y seguro de desempleo suavizan el ciclo sin intervención explícita.

**Crowding out:** el gasto público eleva tasas de interés y reduce inversión privada.

**Déficit vs deuda:** déficit es flujo anual (gastos > ingresos); deuda es el stock acumulado.', false, null, 3),
  ('ec0cfdc8-15fa-4248-89d7-36b7773c0ea1', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'politica-monetaria', 'Política Monetaria', '**¿Qué es?** Control de la oferta monetaria y tasas de interés por el banco central para lograr estabilidad de precios y pleno empleo.

**Herramientas:** tasa de referencia, operaciones de mercado abierto (OMA), encaje bancario.

**Regla de Taylor:** i = r* + π + 0.5(π − π*) + 0.5(Y − Y*). Guía para fijar la tasa de interés.

**Mecanismos de transmisión:** tasa → crédito → consumo e inversión → PIB e inflación.

**No convencional:** Quantitative Easing (compra masiva de bonos), forward guidance (comunicación futura).

**Trampa de liquidez:** cuando tasas están en 0%, la política monetaria pierde efectividad.

> **BCRP**
>
> El Banco Central de Reserva del Perú es autónomo desde 1993. Su meta de inflación es 2% ± 1% y su tasa de referencia es la herramienta principal de política monetaria.', false, null, 4),
  ('b7ec02b6-ac85-4e1e-99a0-d681f33b9ae0', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'crecimiento-economico', 'Crecimiento Económico', '**¿Qué es?** Aumento sostenido de la capacidad productiva de un país (PIB real per cápita a largo plazo).

```
Y = A × F(K, L) → Cobb-Douglas: Y = A × K^α × L^(1−α)
```

**Modelo de Solow-Swan:** el crecimiento depende del capital (K), trabajo (L) y tecnología (A). Hay retornos decrecientes del capital. Sin cambio tecnológico, se llega a un estado estacionario.

**Contabilidad del crecimiento:** crecimiento del PIB = crecimiento K + crecimiento L + PTF (productividad total de factores).

**Factores clave:** capital físico, capital humano, tecnología e innovación, instituciones, comercio internacional.

**Convergencia económica:** países pobres crecen más rápido que ricos (si tienen instituciones similares). Corea del Sur: de nivel africano en 1960 a comparable con España hoy.

**Regla del 70:** 70 / tasa de crecimiento anual = años para duplicar el PIB. Ej: 3% → 23 años.', false, null, 5),
  ('08491c9d-2e8f-4337-96dd-a9526c1d0907', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'tipo-de-cambio', 'Tipo de Cambio', '**¿Qué es?** Precio de una moneda expresado en términos de otra. Ej: 1 USD = 3.75 PEN.

**Regímenes cambiarios:** fijo (banco central fija el valor), fluctuante (mercado determina), bandas, dolarización.

**Determinantes:** inflación relativa, tasas de interés, balanza comercial, expectativas, especulación.

**Paridad del Poder Adquisitivo (PPA):** el tipo de cambio debería igualar precios de canastas idénticas entre países (ley de un solo precio). Ej: Big Mac Index.

**Efectos de una depreciación:** exportaciones más baratas y competitivas, importaciones más caras (inflación importada).

> **Contexto Peruano**
>
> Perú tiene un régimen de tipo de cambio fluctuante. El BCRP interviene para evitar volatilidad excesiva, pero no fija un nivel. Las remesas del exterior y los precios del cobre afectan significativamente al tipo de cambio.', false, null, 6),
  ('28cb347c-d98b-4f83-830a-dfb1b61fedc8', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'balanza-de-pagos', 'Balanza de Pagos', '**¿Qué es?** Registro de todas las transacciones entre residentes de un país y el resto del mundo.

**Estructura:** cuenta corriente (bienes, servicios, rentas, transferencias), cuenta de capital, cuenta financiera (IED, portafolio, reservas).

**Principio:** Cuenta corriente + Cuenta de capital + Cuenta financiera = 0.

**Condición Marshall-Lerner:** una depreciación mejora la balanza comercial si la suma de elasticidades de exportaciones e importaciones > 1.

**Efecto J-curva:** tras una depreciación, la balanza primero empeora y luego mejora.

**Trilema de Mundell-Fleming:** tipo de cambio fijo, libre movilidad de capitales y política monetaria autónoma: solo puedes elegir 2 de 3.', false, null, 7),
  ('7b1fadb5-8fd7-4d93-9bf2-0a36da0b9d98', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'deuda-publica', 'Deuda Pública', '**¿Qué es?** Dinero que el gobierno debe a prestamistas, acumulación de déficits fiscales pasados.

**Interna vs externa:** interna en moneda local (menos riesgosa), externa en moneda extranjera (más riesgosa).

**Indicadores:** Deuda/PIB (alerta >60% para emergentes), servicio de deuda/ingresos fiscales, déficit primario.

**Equivalencia Ricardiana:** si el gobierno se endeuda, los ciudadanos anticipan futuros impuestos y ahorran más (efecto neutro en la práctica parcial).

**Riesgos:** deuda crece más que el PIB → insostenible; riesgo cambiario; prima de riesgo país alta → menor inversión; default (Argentina 2001, Grecia 2012).

> **Perú vs Mundo**
>
> Perú: deuda pública ≈ 35% del PIB (baja), mayormente en soles y a tasa fija. Japón: >260% del PIB pero mayormente interna y en yenes.', false, null, 8),
  ('b0a28c1e-4503-4d96-886a-2c2157a94b62', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'oferta-y-demanda-agregada', 'Oferta y Demanda Agregada', '**Demanda Agregada (DA):** DA = C + I + G + (X − M). Pendiente negativa (a mayor nivel de precios, menor poder adquisitivo).

**Oferta Agregada (OA):** corto plazo (pendiente positiva — salarios rígidos), largo plazo (vertical — nivel potencial).

**Shocks de demanda:** cambios en consumo, inversión o gasto desplazan la DA.

**Shocks de oferta:** cambios en costos desplazan la OA. Shock negativo → **estanflación** (menor PIB + mayor inflación). Ej: petróleo 1973, 2022.

**Trampa de liquidez (Keynes):** con tasas en 0%, solo la política fiscal funciona.', false, null, 9),
  ('49cd7413-b5bc-490d-ac2a-759928e2cfbb', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'modelos-macroeconomicos', 'Modelos Macroeconómicos', '**Keynesiano (Keynes, 1936):** la demanda agregada determina la actividad. El gobierno debe intervenir. Dio origen a la macroeconomía moderna.

**Clásico/Neoclásico (Smith, Say, Marshall):** los mercados se autorregulan. Ley de Say: la oferta crea su propia demanda.

**Monetarista (Friedman, 1960s):** la inflación es siempre un fenómeno monetario. Propone regla monetaria fija.

**Expectativas Racionales (Lucas, Sargent):** la gente anticipa políticas. Solo shocks inesperados afectan el PIB real.

**Síntesis Neoclásica (Samuelson, Hicks):** keynesianismo a corto plazo + clásicos a largo plazo. Modelo IS-LM.

**Nuevo Keynesianismo (Mankiw, Stiglitz):** microfundamentos para rigideces de precios (costos de menú, contratos).

**RBC (Kydland, Prescott):** los ciclos son causados por shocks tecnológicos, no por fallos de mercado.

**DSGE:** modelos modernos que integran expectativas racionales y shocks estocásticos, usados por bancos centrales.', false, null, 10),
  ('4f741757-d3e7-4dbe-a9a8-bc5ad7d99d64', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'ciclos-economicos', 'Ciclos Económicos', '**¿Qué son?** Fluctuaciones periódicas de la actividad económica alrededor de su tendencia de largo plazo.

**Fases:** expansión (auge) → pico → recesión (contracción) → fondo (valle).

**Tipos:** Kitchin (3-5 años, inventarios), Juglar (7-11 años, inversión), Kuznets (15-25 años, construcción), Kondratieff (45-60 años, revoluciones tecnológicas).

**Causas:** keynesiana (demanda agregada), monetaria (oferta monetaria), Schumpeter (innovación), RBC (shocks tecnológicos), política (ciclo electoral).

**Indicadores:** adelantados (confianza, bolsa), coincidentes (PIB, empleo), rezagados (desempleo, inflación).

**Ejemplo — Crisis 2008:** expansión 2003-2007, pico 2007, recesión 2008-2009 (Lehman Brothers), recuperación desde 2010.

> **Ciclos en Perú**
>
> Los ciclos peruanos están ligados a los precios de materias primas (cobre, oro). Cuando suben, hay auge; cuando bajan, recesión. También afectan El Niño y la inversión privada.', false, null, 11),
  ('77bf8cd9-24c7-48dd-a0b8-0fa1635e05fe', 'd8292d94-8e8f-4ba7-82ca-998d21a8e652', 'autoevaluacion', 'Autoevaluación', 'Pon a prueba lo que aprendiste en este curso con un quiz rápido.', true, 'quiz-macro', 12),
  ('6b3116e4-9e1c-4a88-8d98-0a4845dc159d', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'ley-de-oferta-y-demanda', 'Ley de Oferta y Demanda', '- **Ley de demanda:** A mayor precio, menor cantidad demandada (y viceversa)
- **Ley de oferta:** A mayor precio, mayor cantidad ofrecida (y viceversa)
- **Equilibrio:** Punto donde se cruzan oferta y demanda
- **Ejemplo:** Si el café sube de $20 a $30, la gente compra menos café y busca alternativas
- **¿Qué desplaza la demanda?**
- • Cambios en ingresos
- • Preferencias del consumidor
- • Precio de bienes relacionados (sustitutos y complementos)
- • Expectativas futuras
- **¿Qué desplaza la oferta?**
- • Costos de producción
- • Tecnología
- • Número de vendedores
- • Impuestos y subsidios
- **Precios máximos (price ceiling):** Cuando el gobierno fija un precio por debajo del equilibrio, se genera escasez (exceso de demanda). Ejemplo: control de alquileres
- **Precios mínimos (price floor):** Cuando el gobierno fija un precio por encima del equilibrio, se genera excedente o superávit (exceso de oferta). Ejemplo: salario mínimo, precios agrícolas
- **Escasez vs. Superávit:** La escasez ocurre cuando la demanda supera la oferta al precio vigente; el superávit cuando la oferta supera la demanda
- **Cambios en el equilibrio:** Un aumento en la demanda eleva precio y cantidad; un aumento en la oferta reduce precio pero eleva cantidad', false, null, 0),
  ('451e1b5e-c409-4f96-a0f9-e740457308d1', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'elasticidad', 'Elasticidad', '- **¿Qué mide?** Qué tanto responde la cantidad a cambios en precio o ingreso
- **Elasticidad precio (Ed):**
- Ed = % cambio cantidad / % cambio precio
- • Ed > 1: elástico (la cantidad cambia mucho)
- • Ed = 1: unitaria
- • Ed < 1: inelástico (la cantidad casi no cambia)
- **Ejemplo:** La gasolina es inelástica (necesitas auto aunque suba). Los dulces son elásticos (puedes dejar de comprarlos)
- **Relación con ingresos:**
- • Si Ed > 1: bajar precio SUBE ingresos totales
- • Si Ed < 1: subir precio SUBE ingresos totales
- **Elasticidad ingreso:** Mide cómo cambia la demanda con el ingreso
- • Bien normal: elasticidad ingreso positiva (Ej: ropa, electrodomésticos)
- • Bien inferior: elasticidad ingreso negativa (Ej: transporte público, fideos genéricos)
- • Bien de lujo: elasticidad ingreso > 1 (Ej: viajes al extranjero)
- **Elasticidad cruzada (Exy):** Mide cómo cambia la demanda del bien X cuando cambia el precio del bien Y
- • Exy > 0: bienes sustitutos (si sube el café, aumenta la demanda de té)
- • Exy < 0: bienes complementos (si sube el café, cae la demanda de leche)
- • Exy = 0: bienes independientes
- **Determinantes de la elasticidad:**
- • Existencia de sustitutos cercanos (más sustitutos → más elástico)
- • Necesidad del bien (necesidades básicas son inelásticas)
- • Horizonte temporal (largo plazo más elástico que corto plazo)
- • Proporción del ingreso (bienes caros tienden a ser más elásticos)', false, null, 1),
  ('72bd9798-e0b5-4348-834b-7eb8fc94bfd7', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'utilidad-y-consumidor', 'Utilidad y Consumidor', '- **Utilidad:** Satisfacción que obtienes de consumir un bien
- **Utilidad marginal:** Utilidad ADICIONAL de consumir una unidad más
- **Ley de utilidad marginal decreciente:** Cada unidad extra da MENOS satisfacción
- **Ejemplo:** La primera rebanada de pizza rica. La quinta ya no es tan buena. La décima, ¡nada de gracia!
- **Curvas de indiferencia:** Combinaciones de bienes que dan la misma utilidad
- • Son convexas al origen (reflejan TMS decreciente)
- • Pendiente negativa (si reduces un bien, necesitas más del otro)
- • Cuanto más lejos del origen, mayor utilidad
- **Restricción presupuestaria:** Px · X + Py · Y = I
- • Px = precio del bien X, Py = precio del bien Y, I = ingreso
- • La pendiente es -Px/Py (indica la tasa a la que puedes intercambiar bienes)
- • Cambios en ingreso desplazan la recta paralelamente
- **Tasa Marginal de Sustitución (TMS):** Cuánto de Y estás dispuesto a sacrificar por una unidad más de X, manteniendo la utilidad constante
- **Regla de optimización:** Utilidad marginal por peso debe ser igual en todos los bienes
- • Si la pizza da más "gusto por peso" que las hamburguesas, gasta más en pizza', false, null, 2),
  ('a3e36ab0-2368-47be-a541-a6fbd6aba4d7', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'costos-de-produccion', 'Costos de Producción', '- **Costos fijos:** No cambian con la producción (alquiler, maquinaria)
- **Costos variables:** Cambian con la producción (materia prima, mano de obra)
- **Costo total:** CF + CV
- **Costo marginal:** Costo de producir UNA unidad más
- **Fórmula:** CM = ΔCT / ΔQ
- **Ejemplo:** Si producir 100 camisas cuesta $5000 y 101 cuesta $5050, el costo marginal es $50
- **Costo medio:** CT / Cantidad producida
- **Regla de maximización:** Producir hasta que Ingreso Marginal = Costo Marginal
- **Retornos a escala:**
- • Crecientes: duplicar inputs → más del doble de output
- • Constantes: duplicar inputs → doble de output
- • Decrecientes: duplicar inputs → menos del doble
- **Economías de escala:** Cuando el costo medio disminuye al aumentar la producción (especialización, descuentos por volumen, tecnología eficiente)
- **Deseconomías de escala:** Cuando el costo medio aumenta al crecer demasiado (problemas de coordinación, burocracia)
- **Curva LRAC (Costo Medio de Largo Plazo):** Envuelve todas las curvas de corto plazo; tiene forma de U y muestra el menor costo posible para cada nivel de producción
- **Condición de cierre:** En el corto plazo, si el precio es menor al costo variable medio, la empresa debe cerrar temporalmente', false, null, 3),
  ('c6961c16-5703-4ec4-849a-6d433508d2ed', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'estructuras-de-mercado', 'Estructuras de Mercado', '- **Competencia perfecta:**
- • Muchos compradores y vendedores
- • Producto homogéneo (igual)
- • Libre entrada y salida
- • Ejemplo: mercado agrícolas (trigo, maíz)
- **Monopolio:**
- • Un solo vendedor
- • Producto sin sustitutos cercanos
- • Barreras de entrada altas
- • Ejemplo: empresa de agua potable
- **Oligopolio:**
- • Pocos vendedores dominantes
- • Producto puede ser diferenciado
- • Estrategias interdependientes
- • Ejemplo: compañías de telefonía, aerolíneas
- **Competencia monopolística:**
- • Muchos vendedores
- • Producto diferenciado (marca, calidad)
- • Ejemplo: restaurantes, ropa, cafeterías
- **Barreras de entrada:** Obstáculos que impiden la entrada de nuevos competidores
- • Barreras naturales: economías de escala, recursos escasos
- • Barreras legales: patentes, licencias, derechos de autor
- • Barreras estratégicas: guerra de precios, publicidad agresiva, control de insumos
- **Discriminación de precios:** Vender el mismo producto a diferentes precios según la disposición a pagar
- • 1er grado: cada cliente paga su precio máximo (tarifa personalizada)
- • 2do grado: precio varía según cantidad o calidad (descuentos por volumen)
- • 3er grado: precio varía según segmento (estudiantes, tercera edad)', false, null, 4),
  ('1b1ed449-98b3-4e30-a1d1-e6592b0a74fd', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'fallos-de-mercado', 'Fallos de Mercado', '- **¿Qué es?** Cuando el mercado libre no asigna recursos eficientemente
- **Externalidades:**
- • Negativas: una fábrica contamina → afecta a otros (costo no pagado)
- • Positivas: vacunas → protegen a todos (beneficio no cobrado)
- **Bienes públicos:**
- • No excluibles: no puedes impedir que alguien los use
- • No rivales: uno usar no reduce para otros
- • Ejemplo: defensa nacional, alumbrado público
- **Problema del polizón:** Quiero usar el bien sin pagar
- **Asimetría de información:**
- • Adverse selection: antes del negocio (usados lemon problem)
- • Moral hazard: después del negocio (seguros)
- **Soluciones:** Impuestos Pigouvianos, regulación, subsidios, bienes públicos
- **Teorema de Coase:** Si los derechos de propiedad están bien definidos y no hay costos de transacción, las partes pueden negociar para resolver externalidades sin intervención del gobierno
- **Impuestos Pigouvianos:** Impuesto sobre actividades con externalidades negativas para igualar el costo social con el privado. Ejemplo: impuesto al carbono
- **Subsidios Pigouvianos:** Subsidio a actividades con externalidades positivas (educación, vacunación, energías renovables)
- **Tragedia de los comunes:** Cuando un recurso compartido se sobreexplota porque cada individuo actúa en su propio interés. Ejemplo: sobrepesca, pastizales comunales', false, null, 5),
  ('7a3cd50d-17e7-4e38-b7d9-bff0dd8cc39e', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'teoria-del-consumidor', 'Teoría del Consumidor', '- **Restricción presupuestaria:** Px·X + Py·Y = I
- **Ejemplo:** Si tienes $100, las manzanas cuestan $10 y las peras $5:
- • Puedes comprar 10 manzanas O 20 peras O cualquier combinación
- **Curvas de indiferencia:**
- • Muestran combinaciones que dan igual satisfacción
- • Nunca se cruzan
- • Cuanto más lejos del origen, mayor utilidad
- **Tasa marginal de sustitución (TMS):**
- • Cuánto de un bien estás dispuesto a dar por otro
- • Disminuye a medida que tienes más de ese bien
- **Equilibrio del consumidor:** Donde la restricción presupuestaria es tangente a la curva de indiferencia
- **Efecto sustitución vs ingreso:** Cuando baja el precio, compras más porque es relativamente más barato Y porque tienes más poder adquisitivo
- **Ecuación de Slutsky:** Descompone el cambio total en la demanda en efecto sustitución (cambio relativo de precios) + efecto ingreso (cambio en poder adquisitivo)
- • Efecto sustitución: el consumidor reemplaza bienes caros por baratos
- • Efecto ingreso: el consumidor se siente "más rico" o "más pobre"
- **Bienes Giffen:** Bien inferior cuya demanda aumenta cuando sube su precio (viola la ley de demanda). Caso extremo donde el efecto ingreso domina al efecto sustitución. Ejemplo clásico: papas en la hambruna irlandesa
- **Bienes normales vs. inferiores:** Un bien normal aumenta su demanda al subir el ingreso; un bien inferior la reduce
- **Curva de Engel:** Relación entre ingreso y cantidad demandada de un bien (pendiente positiva para normales, negativa para inferiores)', false, null, 6),
  ('e7a553b7-91ab-402a-bf33-277b7df5aa57', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'teoria-de-la-empresa', 'Teoría de la Empresa', '- **Función de producción:** Q = f(L, K)
- • L = trabajo, K = capital
- • Muestra máxima producción posible con inputs dados
- **Productividad marginal:**
- • PMg = ΔQ / ΔL (cuánto produce un trabajador más)
- • Ley de productividad marginal decreciente
- **Costos de producción:**
- • Costo fijo (CF): no cambia con Q (alquiler, maquinaria)
- • Costo variable (CV): cambia con Q (materia prima, mano de obra)
- • Costo total (CT) = CF + CV
- • Costo marginal (CMg) = ΔCT / ΔQ
- • Costo medio (CMe) = CT / Q
- **Maximización de beneficios:**
- • Producir hasta que Ingreso Marginal = Costo Marginal (IMg = CMg)
- • Si IMg > CMg: producir más aumenta beneficios
- • Si IMg < CMg: producir menos aumenta beneficios
- **Escalas de producción:**
- • Retornos crecientes: duplicar inputs → > doble output
- • Retornos constantes: duplicar inputs → doble output
- • Retornos decrecientes: duplicar inputs → < doble output
- **Isocuantas:** Curvas que muestran todas las combinaciones de L y K que producen la misma cantidad de output. Análogas a las curvas de indiferencia del consumidor
- **TMST (Tasa Marginal de Sustitución Técnica):** Cantidad de capital que se puede reducir al aumentar una unidad de trabajo, manteniendo la producción constante. TMST = -ΔK / ΔL = PMgL / PMgK
- **Isocosto:** Recta que muestra todas las combinaciones de L y K que cuestan lo mismo (w·L + r·K = CT). Pendiente = -w/r
- **Optimización de la producción:** La empresa minimiza costos donde la isocuanta es tangente a la recta de isocosto: PMgL / w = PMgK / r
- **Condiciones de beneficio cero en competencia perfecta:** En el largo plazo, los beneficios económicos tienden a cero porque la libre entrada/salida elimina ganancias extraordinarias', false, null, 7),
  ('0dec800a-cedb-472d-beca-7123f1575044', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'mercados-de-factores', 'Mercados de Factores', '- **¿Qué son?** Donde se determinan los precios de los factores de producción (trabajo, capital, tierra)
- **Mercado de trabajo:**
- • Oferta: trabajadores que quieren empleo
- • Demanda: empresas que quieren contratar
- • Salario de equilibrio donde oferta = demanda
- **Capital:**
- • Tasa de interés = precio del capital
- • Inversión: sacrificar consumo presente por futuro
- **Tierra y recursos naturales:**
- • Renta: pago por uso de la tierra
- • Oferta inelástica (no se puede crear más tierra)
- **Determinantes del salario:**
- • Productividad marginal del trabajo
- • Oferta de trabajadores calificados
- • Poder de negociación (sindicatos)
- • Salario mínimo (regulación)
- **Monopsonio:** Mercado con un solo comprador de trabajo (ej: empresa grande en pueblo pequeño). El monopsonio paga salarios menores al de competencia y contrata menos trabajadores
- **Sindicatos y negociación colectiva:** Los sindicatos aumentan el poder de negociación de los trabajadores, pudiendo elevar salarios por encima del equilibrio. La negociación colectiva busca equilibrar el poder entre empleadores y empleados
- **Teoría del salario de eficiencia:** Pagar salarios por encima del mercado puede aumentar la productividad (menor rotación, mayor esfuerzo, mejores trabajadores). Ayuda a explicar el desempleo involuntario
- **Monopsonio bilateral:** Situación donde un solo comprador (monopsonio) enfrenta un solo vendedor (sindicato). El salario depende del poder de negociación de cada parte
- **Capital humano:** Inversión en educación, formación y salud que aumenta la productividad del trabajador. Explica diferencias salariales entre trabajadores', false, null, 8),
  ('99b5ea77-27b9-49d3-8b91-bb638cc5ab07', '33aea038-cef6-4213-b4d2-7cf7723d9358', 'bienestar-y-eficiencia', 'Bienestar y Eficiencia', '- **Excedente del consumidor:**
- • Diferencia entre lo que el consumidor está dispuesto a pagar y lo que paga
- • Área entre la curva de demanda y el precio
- **Excedente del productor:**
- • Diferencia entre el precio y el costo mínimo de producción
- • Área entre el precio y la curva de oferta
- **Excedente total:** EC + EP → se maximiza en competencia perfecta
- **Pérdida irrecuperable (deadweight loss):**
- • Pérdida de eficiencia por intervenciones (impuestos, precios máximos/mínimos)
- **Óptimo de Pareto:**
- • No se puede mejorar a alguien sin empeorar a otro
- • En competencia perfecta → el mercado logra Pareto
- **Impuestos y eficiencia:**
- • Los impuestos crean pérdida irrecuperable
- • Cuanto más elástica la oferta/demanda, mayor la pérdida
- **Ejemplo:** Un impuesto al cigarette reduce consumo pero crea mercado negro y pérdida de eficiencia
- **Primer Teorema del Bienestar:** Un equilibrio competitivo (bajo competencia perfecta, sin externalidades) es Pareto eficiente. El mercado asigna recursos de manera óptima sin intervención
- **Segundo Teorema del Bienestar:** Cualquier asignación Pareto eficiente puede lograrse como un equilibrio competitivo, siempre que se redistribuyan los recursos iniciales adecuadamente (equidad vs. eficiencia)
- **Fallos de mercado como fallos del bienestar:** Cuando hay externalidades, bienes públicos, poder de mercado o asimetrías de información, el mercado no logra eficiencia y se requiere intervención
- **Frontera de posibilidades de utilidad:** Muestra todas las combinaciones de utilidad de los individuos que son Pareto eficientes. El punto que se elige depende de juicios de valor sobre equidad
- **Análisis costo-beneficio:** Herramienta para evaluar proyectos y políticas públicas comparando los beneficios sociales totales con los costos sociales totales. Un proyecto es deseable si el beneficio neto es positivo', false, null, 9),
  ('3ae0ee3e-a47a-4b23-941a-48dc0b73a770', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'medidas-de-tendencia-central', 'Medidas de Tendencia Central', '- **Media (promedio):** Suma de todos los valores dividida entre la cantidad
- • Fórmula: μ = Σxi / n
- • Ejemplo: Notas 7, 8, 9, 10 → Media = (7+8+9+10)/4 = 8.5
- **Mediana:** Valor central cuando los datos están ordenados
- • Datos 1, 3, 5, 7, 9 → Mediana = 5
- • Datos 1, 3, 5, 7 → Mediana = (3+5)/2 = 4
- • Más robusta que la media ante valores extremos
- **Moda:** Valor que más se repite
- • Datos 2, 3, 3, 4, 5 → Moda = 3
- • Puede haber varias modas (bimodal, trimodal)
- **¿Cuándo usar cuál?**
- • Media: datos simétricos sin outliers
- • Mediana: datos con valores extremos (ingresos, precios de casas)
- • Moda: datos categóricos (color favorito)
- **Media ponderada:** Cada valor tiene un peso distinto según su importancia
- • Fórmula: x̄ = Σ(wᵢ · xᵢ) / Σwᵢ
- **Media geométrica:** Útil para tasas de crecimiento y rendimientos
- • Fórmula: G = (∏xᵢ)^(1/n)
- **Percentiles y cuartiles:** Dividen los datos en 100 o 4 partes iguales
- • Q₂ coincide con la mediana; rango intercuartílico (IQR = Q₃ − Q₁) mide dispersión', false, null, 0),
  ('0f847424-40c1-4dcc-8266-9ef3a30eb85b', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'medidas-de-dispersion', 'Medidas de Dispersión', '- **Rango:** Diferencia entre el valor máximo y mínimo
- • Datos 2, 5, 8, 12 → Rango = 12 - 2 = 10
- **Varianza:** Promedio de las desviaciones al cuadrado
- • Fórmula: σ² = Σ(xi - μ)² / n
- **Desviación estándar:** Raíz cuadrada de la varianza
- • σ = √σ²
- • Misma unidad que los datos originales
- **Ejemplo:** Ingresos mensuales: $2000, $2500, $3000, $3500, $4000
- • Media = $3000
- • Desviación estándar ≈ $707
- **Coeficiente de variación:** CV = (σ/μ) × 100%
- • Permite comparar dispersión entre datasets diferentes
- **Regla empírica:** En distribución normal:
- • 68% de datos dentro de μ ± σ
- • 95% dentro de μ ± 2σ
- • 99.7% dentro de μ ± 3σ
- **Rango intercuartílico (IQR):** Diferencia entre Q₃ y Q₁
- • Resistente a outliers; base del diagrama de caja y bigotes
- **Desviación media absoluta:** MAD = Σ|xi − μ| / n
- • Menos sensible a valores extremos que la varianza
- **Asimetría y curtosis:** Forma de la distribución
- • Asimetría positiva (cola derecha) vs negativa (cola izquierda)
- • Curtosis mide el grosor de las colas (leptocúrtica, platicúrtica)', false, null, 1),
  ('1346c410-a13b-4613-96f3-d2aa1d72decb', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'probabilidad-basica', 'Probabilidad Básica', '- **¿Qué es?** Posibilidad de que ocurra un evento (0 a 1, o 0% a 100%)
- **Axiomas:**
- • P(A) ≥ 0 siempre
- • P(espacio muestral) = 1
- • Eventos mutuamente excluyentes: P(A o B) = P(A) + P(B)
- **Probabilidad condicional:**
- • P(A|B) = P(A y B) / P(B)
- • "Probabilidad de A, dado que ocurrió B"
- **Teorema de Bayes:**
- • P(A|B) = P(B|A) × P(A) / P(B)
- • Actualiza probabilidades con nueva información
- **Ejemplo:**
- • 10% tiene enfermedad (P(E) = 0.1)
- • Test detecta 90% de enfermos (P(+|E) = 0.9)
- • 5% falsos positivos (P(+|no E) = 0.05)
- • Si test es positivo, ¿probabilidad real de estar enfermo?
- • P(E|+) = (0.9 × 0.1) / [(0.9×0.1) + (0.05×0.9)] = 67%
- **Independencia estadística:** P(A ∩ B) = P(A) × P(B)
- • Si se cumple, A y B son independientes; saber uno no informa sobre el otro
- **Ley de probabilidad total:** Particionar el espacio muestral para calcular P(B)
- • P(B) = Σ P(B|Aᵢ) · P(Aᵢ)
- **Variable aleatoria:** Función que asigna un número a cada resultado
- • Discreta vs continua; función de probabilidad (fmp) y densidad (fdp)
- **Valor esperado y varianza:** E[X] = Σ x·P(x); Var(X) = E[(X−μ)²]
- • Propiedades de linealidad de la esperanza: E[aX+b] = aE[X]+b', false, null, 2),
  ('d882ef9a-1c88-43fc-8978-4707f7c980c9', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'distribuciones-de-probabilidad', 'Distribuciones de Probabilidad', '- **Distribución binomial:** Éxitos en n ensayos independientes
- • P(X=k) = C(n,k) × p^k × (1-p)^(n-k)
- • Ejemplo: Lanzar moneda 10 veces, ¿cuántas caras?
- **Distribución normal (Gauss):**
- • Forma de campana simétrica
- • Definida por media (μ) y desviación estándar (σ)
- • Estándar: μ=0, σ=1
- • Muchos fenómenos naturales la siguen
- **Distribución de Poisson:**
- • Eventos raros en un intervalo de tiempo/espacio
- • P(X=k) = (λ^k × e^-λ) / k!
- • Ejemplo: Llamadas telefónicas por hora, accidentes por día
- **Distribución uniforme:**
- • Todos los valores igual de probables
- • Ejemplo: Dado justos, número aleatorio
- **Distribución t de Student:** Colas más anchas que la normal
- • Grados de libertad (gl); converge a normal cuando gl → ∞
- • Ideal para muestras pequeñas y varianza poblacional desconocida
- **Distribución chi-cuadrado (χ²):** Suma de normales estándar al cuadrado
- • Usada en pruebas de independencia, bondad de ajuste, y varianza
- **Distribución F de Fisher:** Cociente de dos chi-cuadrado independientes
- • Fundamental en ANOVA y comparación de varianzas entre grupos
- **Teorema del límite central:** La media muestral tiende a normal aunque la población no lo sea
- • Justifica usar la normal para inferencia con muestras grandes (n ≥ 30)', false, null, 3),
  ('5c650e1c-361f-4714-8e66-ac80da753ee9', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'muestreo', 'Muestreo', '- **¿Por qué muestrear?** Censar toda la población es costoso/imposible
- **Muestreo aleatorio simple:** Cada individuo tiene igual probabilidad
- **Muestreo estratificado:** Dividir en grupos (estratos) y muestrear cada uno
- **Muestreo por conglomerados:** Muestrear grupos completos
- **Tamaño de muestra:**
- • n = (Z² × σ²) / E²
- • Z = valor Z para nivel de confianza (1.96 para 95%)
- • σ = desviación estándar
- • E = margen de error
- **Error de muestreo:** Diferencia entre estadístico muestral y parámetro poblacional
- **Sesgo de selección:** Muestra no representativa de la población
- **Ejemplo:** Encuesta electoral: no preguntar solo a jóvenes (sesgo)
- **Muestreo sistemático:** Seleccionar cada k-ésimo elemento tras un inicio aleatorio
- • Riesgo de periodicidad oculta en los datos
- **Muestreo por cuotas:** No aleatorio; se fijan cuotas por subgrupo poblacional
- • Más barato pero no permite calcular error de muestreo teórico
- **Error no muestral:** Sesgos por formulación, respuesta, o procesamiento de datos
- • Puede ser más grave que el error de muestreo mismo', false, null, 4),
  ('48076054-41fb-45ae-8ae1-e1c86de738e9', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'inferencia-estadistica', 'Inferencia Estadística', '- **¿Qué es?** Hacer conclusiones sobre una población a partir de una muestra
- **Intervalos de confianza:**
- • Rango donde probablemente está el valor real
- • IC 95%: x̄ ± 1.96 × (σ/√n)
- • "Estamos 95% seguros de que la media real está aquí"
- **Pruebas de hipótesis:**
- • H₀: hipótesis nula (no hay efecto)
- • H₁: hipótesis alternativa (hay efecto)
- • p-valor: probabilidad de ver estos datos si H₀ es cierta
- • Si p < 0.05, rechazamos H₀
- **Errores tipo:**
- • Tipo I: Rechazar H₀ siendo cierta (falso positivo)
- • Tipo II: No rechazar H₀ siendo falsa (falso negativo)
- **Ejemplo:** ¿El nuevo método de enseñanza es mejor?
- • H₀: no hay diferencia
- • Si p = 0.03, hay evidencia de que sí es mejor
- **Potencia estadística:** Probabilidad de rechazar H₀ cuando es falsa (1 − β)
- • Depende de tamaño del efecto, tamaño muestral, y nivel de significancia α
- **Intervalo de confianza para diferencia de medias:** Comparar dos grupos independientes
- • Prueba t de dos muestras: t = (x̄₁ − x̄₂) / EE
- **Teorema de límite central aplicado:** La distribución muestral de x̄ es aproximadamente normal
- • Permite construir IC y pruebas sin asumir distribución poblacional específica
- **Valor crítico y región de rechazo:** zα/2 define los límites de la zona de rechazo
- • Prueba unilateral vs bilateral según la dirección de H₁', true, 'simulador-hipotesis', 5),
  ('e1146c11-76c2-4e12-8ed1-9325c322c18e', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'regresion-lineal', 'Regresión Lineal', '- **¿Qué es?** Modelar la relación entre dos variables
- **Fórmula:** Y = β₀ + β₁X + ε
- • Y = variable dependiente (respuesta)
- • X = variable independiente (predictor)
- • β₀ = intercepto
- • β₁ = pendiente (cambia Y por unidad de X)
- • ε = error aleatorio
- **Mínimos cuadrados ordinarios (MCO):**
- • Minimiza la suma de errores al cuadrado
- • Encuentra la línea que mejor ajusta
- **R² (coeficiente de determinación):**
- • Proporción de varianza de Y explicada por X
- • Va de 0 a 1 (0% a 100%)
- • R² = 0.85 significa que X explica 85% de la variación en Y
- **Ejemplo:** Relación entre educación (años) e ingresos:
- • Ingresos = 5000 + 2000 × Años_educación
- • Cada año extra → $2000 más de ingreso
- **Advertencia:** Correlación no implica causalidad
- **Supuestos de MCO:** Linealidad, independencia, homocedasticidad, normalidad de errores
- • Violaciones graves pueden sesgar estimadores e inferencias
- **Prueba t para β₁:** H₀: β₁ = 0; verificar si la relación es significativa
- • t = β̂₁ / EE(β̂₁); se compara con t crítico con n−2 gl
- **Intervalo de predicción:** Rango para una nueva observación individual Y₀
- • Más amplio que el IC de la media porque incorpora el error aleatorio ε', false, null, 6),
  ('3e58bf66-7a26-49f0-86c8-9e49a64e2bf7', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'regresion-multiple', 'Regresión Múltiple', '- **¿Qué es?** Modelar Y con múltiples variables independientes
- **Fórmula:** Y = β₀ + β₁X₁ + β₂X₂ + ... + βₖXₖ + ε
- **Ejemplo:** Ingresos = β₀ + β₁(Educación) + β₂(Experiencia) + β₃(Edad)
- **Coeficientes parciales:**
- • β₁ mide el efecto de X₁ manteniendo las demás constantes
- **Hipótesis sobre coeficientes:**
- • H₀: βⱼ = 0 (la variable no tiene efecto)
- • H₁: βⱼ ≠ 0 (la variable sí tiene efecto)
- **Problemas comunes:**
- • **Multicolinealidad:** variables correlacionadas entre sí
- • **Heterocedasticidad:** varianza del error no es constante
- • **Omitted variable bias:** dejar fuera variables relevantes
- **Selección de variables:**
- • Stepwise, forward, backward selection
- • Criterios: AIC, BIC, R² ajustado
- **En economía:** Se usa para estimar returnos a educación, efecto de política, etc.
- **R² ajustado:** Penaliza agregar variables irrelevantes; R̅² = 1 − (SSE/(n−k−1)) / (SST/(n−1))
- • Siempre menor o igual al R²; mejor para comparar modelos con distinto número de predictores
- **Prueba F global:** H₀: β₁ = β₂ = ... = βₖ = 0
- • Evalúa si el modelo en conjunto tiene poder explicativo significativo
- **Interacción entre variables:** Término βₖⱼ(Xₖ·Xⱼ) captura efectos sinérgicos
- • Ejemplo: el retorno a educación puede ser mayor si hay más experiencia laboral', false, null, 7),
  ('c44188f8-684a-4f29-bc91-fda4e0595fb8', '2bc92150-bee2-44ae-9bf1-5daf222b7df8', 'series-de-tiempo', 'Series de Tiempo', '- **¿Qué son?** Datos ordenados cronológicamente (PIB mensual, inflación anual)
- **Componentes:**
- • **Tendencia:** dirección a largo plazo (crecimiento del PIB)
- • **Estacionalidad:** patrones que se repiten (ventas navideñas)
- • **Ciclo:** fluctuaciones alrededor de la tendencia (recesiones)
- • **Ruido:** variación aleatoria
- **Estacionariedad:**
- • Media y varianza constantes en el tiempo
- • Test de Dickey-Fuller para verificar
- • Si no es estacionaria → primeras diferencias
- **Modelos comunes:**
- • **Media móvil (MA):** promedio de los últimos k períodos
- • **Autoregresivo (AR):** Yt depende de valores pasados
- • **ARIMA:** combinación de AR + I (integración) + MA
- **Pronóstico:**
- • Out-of-sample: reservar datos para validar
- • RMSE, MAE para evaluar precisión
- **Ejemplo:** Predecir PIB del próximo trimestre usando datos históricos
- **Función de autocorrelación (ACF) y parcial (PACF):** Identifican rezagos relevantes
- • ACF para identificar MA; PACF para identificar AR
- **Cointegración:** Relación de equilibrio a largo plazo entre series no estacionarias
- • Ejemplo: consumo e ingreso nacional tienden a moverse juntos en el tiempo
- **Modelo ARCH/GARCH:** La varianza del error no es constante (volatilidad financiera)
- • Esencial para modelar riesgos en mercados bursátiles y tasas de cambio', false, null, 8),
  ('d4211940-d6c1-4177-8083-13262ae9884a', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'limites-y-derivadas', 'Límites y Derivadas', '- **Límite:** Valor al que se acerca una función
- • Ejemplo: lim(x→0) (sen x)/x = 1
- **Derivada:** Tasa de cambio instantánea de una función
- • f''(x) = lim(h→0) [f(x+h) - f(x)] / h
- **Reglas de derivación:**
- • d/dx (xⁿ) = nxⁿ⁻¹
- • d/dx (eˣ) = eˣ
- • d/dx (ln x) = 1/x
- • Regla de la cadena: d/dx [f(g(x))] = f''(g(x)) × g''(x)
- **Aplicaciones económicas:**
- • Costo marginal = d/dq (Costo total)
- • Utilidad marginal = d/dx (Utilidad total)
- • Ingreso marginal = d/dq (Ingreso total)
- **Ejemplo:** CT = 100 + 20q + 2q² → CM = 20 + 4q
- **Teorema de L''Hôpital:** lim(f/g) = lim(f''/g'') cuando hay indeterminación
- **Derivadas parciales:** ∂f/∂x mide el cambio en f respecto a x manteniendo y constante
- **Diferencial total:** df = (∂f/∂x)dx + (∂f/∂y)dy, fundamental para elasticidades', false, null, 0),
  ('56df558d-f575-44b6-8f28-c52be44fde06', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'integrales', 'Integrales', '- **¿Qué es?** Operación inversa de la derivada (área bajo la curva)
- **Reglas básicas:**
- • ∫xⁿ dx = xⁿ⁺¹/(n+1) + C
- • ∫eˣ dx = eˣ + C
- • ∫(1/x) dx = ln|x| + C
- **Integral definida:** Área entre a y b
- • ∫[a,b] f(x) dx = F(b) - F(a)
- **Aplicaciones económicas:**
- • Ingreso total = ∫(Ingreso marginal) dq
- • Beneficio = ∫(Beneficio marginal) dq
- • Superávit del consumidor = área entre demanda y precio
- **Ejemplo:** Si CM = 20 + 4q, CT = ∫(20+4q)dq = 20q + 2q² + C
- **Integración por partes:** ∫u dv = uv - ∫v du, útil en funciones logarítmicas
- **Integración por sustitución:** Cambio de variable para integrales compuestas
- **Teorema del valor medio:** Existe c tal que f(c) = (1/(b-a))∫[a,b] f(x) dx', false, null, 1),
  ('09e7b62b-9c7d-49dd-b94b-e91f2ae5d097', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'optimizacion', 'Optimización', '- **¿Para qué?** Encontrar máximos y mínimos (maximizar beneficios, minimizar costos)
- **Condiciones de primer orden:**
- • f''(x) = 0 (punto crítico)
- **Condiciones de segundo orden:**
- • f''''(x) > 0 → mínimo
- • f''''(x) < 0 → máximo
- **Ejemplo - Maximizar beneficio:**
- • Ingreso: R(q) = 100q - 2q²
- • Costo: C(q) = 50 + 20q
- • Beneficio: π(q) = 80q - 2q² - 50
- • π''(q) = 80 - 4q = 0 → q* = 20
- • π''''(q) = -4 < 0 → es máximo
- **Método de Lagrange:**
- • Para optimizar con restricciones
- • L = f(x,y) + λ(g(x,y) - c)
- • Ejemplo: Maximizar utilidad con presupuesto limitado
- **Matriz Hessiana:** H = [[fxx, fxy], [fyx, fyy]] para clasificar puntos críticos en multivariable
- **Condiciones Kuhn-Tucker:** Generalización de Lagrange con restricciones de desigualdad
- **Teorema del Envolvente:** Cómo cambia el valor óptimo al cambiar parámetros exógenos', false, null, 2),
  ('9eb15575-8b99-410d-9302-af06722a39b0', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'algebra-lineal', 'Álgebra Lineal', '- **Matrices:** Arreglos de números en filas y columnas
- **Operaciones:**
- • Suma: elemento a elemento
- • Multiplicación: fila × columna
- • Inversa: A × A⁻¹ = I
- **Sistemas de ecuaciones:**
- • Ax = b → x = A⁻¹b
- • Ejemplo: 2x + y = 10, x + 3y = 15
- **Valores propios:**
- • Av = λv (escalar λ, vector v)
- • Importantes en modelos econométricos (PCA)
- **Aplicaciones económicas:**
- • Modelos de input-output de Leontief
- • Análisis de series de tiempo
- • Optimización de portafolios
- **Rango y nulidad:** Dimensión del espacio columna y del espacio nulo de una matriz
- **Diagonalización:** Si A = PDP⁻¹, permite calcular potencias A^k fácilmente
- **Formas cuadráticas:** Q(x) = xᵀAx, clave para clasificar puntos críticos en optimización', false, null, 3),
  ('b745c171-2e52-416b-8ff9-0073e07bd2e1', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'ecuaciones-diferenciales', 'Ecuaciones Diferenciales', '- **¿Qué son?** Ecuaciones con derivadas de funciones desconocidas
- **EDO de primer orden:**
- • dy/dx = f(x,y)
- • Solución: y = ∫f(x,y)dx + C
- **Ejemplo - Crecimiento exponencial:**
- • dP/dt = rP (la tasa de crecimiento es proporcional al tamaño)
- • Solución: P(t) = P₀e^(rt)
- • P₀ = población inicial, r = tasa de crecimiento
- **Modelo de crecimiento de Solow:**
- • dk/dt = sf(k) - (n+δ)k
- • k = capital per cápita
- • s = tasa de ahorro
- • n = crecimiento poblacional
- • δ = depreciación
- **Aplicaciones:**
- • Modelos de crecimiento económico
- • Dinámica de mercados
- • Difusión de innovaciones
- **EDO de segundo orden:** d²y/dx² + a dy/dx + by = f(x), usada en ciclos económicos
- **Diagramas de fase:** Representación gráfica de la dinámica del sistema económico
- **Análisis de estabilidad:** Determina si el sistema converge a un equilibrio o diverge', false, null, 4),
  ('e01f8863-999e-4595-8860-2084496e5fac', '48a15793-6a4e-4670-8a74-381dcdb78d82', 'analisis-de-series-de-tiempo', 'Análisis de Series de Tiempo', '- **¿Qué es?** Datos ordenados cronológicamente (PIB mensual, inflación anual)
- **Componentes:**
- • Tendencia: dirección a largo plazo
- • Estacionalidad: patrones que se repiten
- • Ciclo: fluctuaciones alrededor de la tendencia
- • Ruido: variación aleatoria
- **Modelos comunes:**
- • Media móvil: promedio de los últimos k períodos
- • ARIMA: autoregresivo integrado de media móvil
- • Exponencial smoothing: más peso a datos recientes
- **Estacionariedad:**
- • Media y varianza constantes en el tiempo
- • Test de Dickey-Fuller para verificar
- **Ejemplo:** Predecir ventas del próximo mes usando datos de los últimos 12 meses
- **Cointegración:** Relación de largo plazo entre dos o más series no estacionarias
- **Modelos GARCH:** Capturan volatilidad cambiante en el tiempo (riesgo financiero)
- **Función de autocorrelación (ACF):** Mide la correlación entre valores separados por k rezagos', false, null, 5),
  ('08efd86b-2258-4e52-b685-a3970129bb69', '398d9827-cb9e-4c35-b013-04f279737508', 'sistemas-economicos', 'Sistemas Económicos', '- **Capitalismo:**
- • Propiedad privada de los medios de producción
- • Libre mercado y competencia
- • Motivación: beneficio económico
- • Ventajas: eficiencia, innovación, libertad
- • Desventajas: desigualdad, monopolios, externalidades
- **Socialismo:**
- • Propiedad estatal o colectiva
- • Planificación central (o parcial)
- • Motivación: bienestar social
- • Ventajas: igualdad, acceso universal
- • Desventajas: ineficiencia, falta de incentivos
- **Economía mixta:**
- • Combinación de mercado y estado
- • La mayoría de países actuales
- • Ejemplo: México, Brasil, España
- **Comunismo (Marx):**
- • Sin propiedad privada
- • "De cada quien según su capacidad, a cada quien según su necesidad"
- • En la práctica: todos los intentos fallaron
- • Críticas al capitalismo: alienación, crisis cíclicas, explotación (Marx)
- • Socialismo de mercado: Yugoslavia, reformas chinas post-Mao
- • Economía ecológica: límites planetarios al crecimiento infinito', false, null, 0),
  ('5dd1aa39-7dd3-4492-a7ac-c7455b601c90', '398d9827-cb9e-4c35-b013-04f279737508', 'rol-del-estado-en-la-economia', 'Rol del Estado en la Economía', '- **¿Para qué interviene el Estado?**
- • Corregir fallos de mercado
- • Proveer bienes públicos
- • Reducir desigualdad
- • Estabilizar la economía
- **Funciones del Estado:**
- • Protector: defensa, justicia, policía
- • Productor: empresas estatales (petróleo, electricidad)
- • Redistribuidor: impuestos progresivos, transferencias
- **Debate:**
- • Intervencionismo vs laissez-faire
- • demasiado gobierno → ineficiencia
- • muy poco → desigualdad y fallos
- **Ejemplo:** Países nórdicos (Suecia, Noruega): alta intervención + alta eficiencia
- • Teoría de la elección pública (Public Choice): los burócratas tienen sus propios incentivos
- • Captura regulatoria: las industrias terminan regulando a sus reguladores
- • Federalismo fiscal: qué nivel de gobierno debe proveer cada bien público', false, null, 1),
  ('07bc21f1-963f-4f16-8277-e4a8a9ea04bd', '398d9827-cb9e-4c35-b013-04f279737508', 'comercio-internacional', 'Comercio Internacional', '- **¿Por qué comercian los países?**
- • Ventaja absoluta (Adam Smith): producir lo que eres mejor
- • Ventaja comparativa (Ricardo): producir lo que tienes MENOR costo de oportunidad
- **Ejemplo de ventaja comparativa:**
- • México: mejor en aguacates, peor en aviones
- • USA: mejor en aviones, peor en aguacates
- • Ambos ganan si cada uno se especializa
- **Teorema de Heckscher-Ohlin:**
- • Los países exportan bienes que usan intensivamente sus factores abundantes
- • México: mano de obra barata → exporta manufactura
- **Proteccionismo vs libre comercio:**
- • Aranceles: impuestos a importaciones
- • Cuotas: límites a cantidades importadas
- • Argumentos a favor: industria naciente, empleo
- • Argumentos en contra: precios más altos, menos eficiencia
- • Dumping y medidas antidumping: vender por debajo del costo para eliminar competidores
- • Cadenas globales de valor: un producto se fabrica en múltiples países
- • Balanza comercial: déficit y superávit, ¿son realmente malos?', false, null, 2),
  ('ede451a6-1faf-488a-a899-8bd9447e187a', '398d9827-cb9e-4c35-b013-04f279737508', 'globalizacion', 'Globalización', '- **¿Qué es?** Integración económica, cultural y política a nivel mundial
- **Dimensiones:**
- • Comercial: más comercio internacional
- • Financiera: flujos de capital globales
- • Tecnológica: internet, comunicaciones
- • Cultural: intercambio de ideas, valores
- **Beneficios:**
- • Mayor crecimiento económico
- • Acceso a más productos
- • Transferencia de tecnología
- • Reducción de pobreza extrema
- **Costos:**
- • Desigualdad entre y dentro de países
- • Pérdida de empleos locales
- • Dependencia externa
- • Degradación ambiental
- **Organizaciones:**
- • OMC: reglas del comercio mundial
- • FMI: estabilidad monetaria internacional
- • Banco Mundial: desarrollo económico
- • Curva del elefante (Milanovic): la globalización benefició a las élites y a la clase media asiática
- • Globalización financiera y crisis (2008): contagio instantáneo entre mercados
- • Movimientos antiglobalización: protestas, nacionalismo, proteccionismo reactivo', false, null, 3),
  ('2292dc92-aade-4029-93b9-53790c20a858', '398d9827-cb9e-4c35-b013-04f279737508', 'desarrollo-economico', 'Desarrollo Económico', '- **Crecimiento vs desarrollo:**
- • Crecimiento: aumento del PIB
- • Desarrollo: mejoras en calidad de vida, educación, salud
- **Indicadores de desarrollo:**
- • PIB per cápita
- • Índice de Desarrollo Humano (IDH)
- • Esperanza de vida
- • Tasa de alfabetización
- **Trampas de pobreza:**
- • Bajo ahorro → bajo capital → baja productividad
- • Mala salud → baja educación → bajo ingreso
- **Modelos de desarrollo:**
- • Rostow: etapas de crecimiento
- • Lewis: sector dual (tradicional vs moderno)
- **Ejemplos exitosos:**
- • Corea del Sur: de pobre a desarrollado en 40 años
- • China: reformas de mercado + control estatal
- • Singapur: inversión en educación y tecnología
- • Modelo Harrod-Domar: el ahorro como motor del crecimiento
- • La trampa del ingreso medio: países que crecen rápido y luego se estancan
- • Desarrollo sostenible y los Objetivos de Desarrollo Sostenible (ODS)', false, null, 4),
  ('c90dc7bb-4a03-4d47-865c-0c8decd1fa81', '398d9827-cb9e-4c35-b013-04f279737508', 'economia-del-bienestar', 'Economía del Bienestar', '- **¿Qué estudia?** Cómo asignar recursos para maximizar el bienestar social
- **Óptimo de Pareto:**
- • No se puede mejorar a uno sin empeorar a otro
- • Eficiente pero no necesariamente justo
- **Teorema fundamental de la economía del bienestar:**
- • Bajo competencia perfecta, el mercado es eficiente (Pareto)
- **Problemas de redistribución:**
- • Teorema de imposibilidad de Arrow: no existe sistema de votación perfecto
- • Dilema: eficiencia vs equidad
- **Curva de posibilidades de producción:**
- • Muestra combinaciones máximas de dos bienes
- • Puntos dentro: ineficiente
- • Puntos fuera: inalcanzables
- **Costo de oportunidad:**
- • Lo que sacrificas al elegir una opción
- • Ejemplo: ir a la universidad = perder ingresos de trabajar
- • Función de bienestar social (Bergson-Samuelson): cómo agregar preferencias individuales
- • Impuesto negativo a la renta y Renta Básica Universal (RBU)
- • Índice de Felicidad Nacional Bruta (Bután) vs PIB', false, null, 5),
  ('c0a38786-d465-48b0-b1c9-42962700be6f', '398d9827-cb9e-4c35-b013-04f279737508', 'pobreza-y-desigualdad', 'Pobreza y Desigualdad', '- **Pobreza absoluta:** No tener para necesidades básicas (comida, techo)
- **Pobreza relativa:** Ingresos significativamente menores al promedio
- **Medidas de desigualdad:**
- • Curva de Lorenz: representa la distribución del ingreso
- • Coeficiente de Gini: 0 (igualdad total) a 1 (desigualdad total)
- **Coeficiente de Gini típicos:**
- • Nórdicos: 0.25-0.30
- • USA: 0.39
- • Latinoamérica: 0.45-0.55
- **Causas de desigualdad:**
- • Educación desigual
- • Discriminación
- • Concentración de capital
- • Corrupción
- **Políticas para reducirla:**
- • Impuestos progresivos
- • Educación pública de calidad
- • Programas sociales focalizados
- • Salario mínimo
- • Movilidad social intergeneracional: ¿los hijos de pobres tienen oportunidad de ser ricos?
- • Captación de élites: cómo los ricos influyen en las reglas del juego
- • Desigualdad de oportunidades vs desigualdad de resultados', false, null, 6),
  ('87e46e7d-d037-4c0e-affb-f26d21f669c2', '398d9827-cb9e-4c35-b013-04f279737508', 'sistema-tributario', 'Sistema Tributario', '- **¿Qué es?** Conjunto de impuestos que recauda el gobierno para financiar sus gastos
- **Tipos de impuestos:**
- • **Directos:** gravan la renta o patrimonio (Impuesto a la Renta, IGV en consumo)
- • **Indirectos:** gravan transacciones (IGV, ISC, aranceles)
- **Principios de tributación (Adam Smith):**
- • Equidad: quien más tiene, más paga
- • Certeza: el contribuyente debe saber cuánto paga
- • Comodidad: fácil de pagar
- • Economía: bajo costo de recaudación
- **Impuestos progresivos vs regresivos:**
- • Progresivos: tasa aumenta con el ingreso (IR)
- • Regresivos: cargan más a los pobres (IGV en proporción)
- **Evasión vs elusión:**
- • Evasión: ilegal (no declarar ingresos)
- • Elusión: legal pero éticamente cuestionable (vacíos legales)
- **En Perú:** SUNAT administra impuestos, IGV = 18%
- • Curva de Laffer: impuestos muy altos reducen la recaudación
- • Impuesto Tobin a transacciones financieras
- • Paraísos fiscales y erosión de la base imponible (BEPS)
- • Tributación ambiental: impuestos verdes al carbono y la contaminación', false, null, 7),
  ('b99dbae9-bdae-4dc1-be7a-bd4caad99ba6', '398d9827-cb9e-4c35-b013-04f279737508', 'economia-del-desarrollo', 'Economía del Desarrollo', '- **¿Qué estudia?** Por qué algunos países son ricos y otros pobres, y cómo lograr el desarrollo
- **Teorías del desarrollo:**
- • **Rostow:** 5 etapas (tradicional → take-off → madurez → consumo masivo)
- • **Estructuralismo (CEPAL):** centro-periferia, industrialización por sustitución
- • **Neoclásico:** mercado libre, apertura comercial, instituciones
- **Indicadores de desarrollo:**
- • IDH (esperanza de vida + educación + ingreso)
- • IPM (pobreza multidimensional)
- • Esperanza de vida, alfabetización, mortalidad infantil
- **Trampas de pobreza:**
- • Bajo capital humano → baja productividad → bajo ingreso
- • Pobreza → mala salud → no pueden trabajar → más pobreza
- **El caso de Perú:**
- • Crecimiento 2002-2013: boom de commodities
- • Pobreza: 55% (2000) → 20% (2023)
- • Desafíos: informalidad, desigualdad regional, educación
- • Teoría de la dependencia (Frank, Cardoso): el subdesarrollo como consecuencia del colonialismo
- • Big Push (Rosenstein-Rodan): inversiones coordinadas para salir del estancamiento
- • Path dependence: la historia importa, los países cargan con su pasado
- • Microcrédito y banca comunal (Muhammad Yunus, Grameen Bank)', false, null, 8),
  ('1b9a5f01-de0f-432c-9b87-6976dd8b6a85', '398d9827-cb9e-4c35-b013-04f279737508', 'instituciones-y-crecimiento', 'Instituciones y Crecimiento', '- **¿Por qué importan las instituciones?**
- • Reglas del juego: leyes, normas, cultura
- • Determinan la eficiencia económica
- **Tipos de instituciones:**
- • **Formales:** constitución, leyes, regulaciones
- • **Informales:** normas sociales, confianza, ética
- **Instituciones inclusivas vs extractivas (Acemoglu):**
- • Inclusivas: distribuyen poder y oportunidades → crecimiento
- • Extractivas: concentran poder en pocos → estancamiento
- **¿Qué promueve el crecimiento?**
- • Derechos de propiedad seguros
- • Estado de derecho
- • Baja corrupción
- • Competencia de mercado
- • Inversión en educación
- **Ejemplo:** Corea del Norte vs Corea del Sur: misma cultura, mismos recursos, instituciones diferentes → resultados opuestos
- • Douglass North: teoría del cambio institucional y path dependence
- • Clientelismo político: intercambio de favores por votos
- • Capital social (Putnam): confianza y redes como motor del desarrollo', false, null, 9);

insert into public.economistas (id, slug, nombre, anio_nacimiento, anio_fallecimiento, pais, escuela, foto_url, cita, cita_autor, biografia_md, aportes, obras, orden)
values
  ('69cd83b1-ea99-4a1f-bb53-11e2bd42411b', 'adam-smith', 'Adam Smith', 1723, 1790, 'Escocia', 'clasica', 'https://upload.wikimedia.org/wikipedia/commons/0/0a/AdamSmith.jpg', 'No es de la benevolencia del carnicero, del cervecero o del panadero que esperamos obtener lo que necesitamos, sino de la consideración que tienen por su propio interés.', 'Adam Smith, La Riqueza de las Naciones', 'Adam Smith es considerado el padre de la economía moderna. Nacido en Kirkcaldy, Escocia, estudió en la Universidad de Glasgow y Oxford. Fue profesor de lógica y luego de filosofía moral. Su obra más importante, "Una investigación sobre la naturaleza y causas de la riqueza de las naciones" (1776), sentó las bases del liberalismo económico y la economía clásica.', '{"Teoría de la \"mano invisible\" del mercado","División del trabajo como fuente de productividad","Libre comercio y ventaja absoluta","Teoría del valor-trabajo","Capitalismo de laissez-faire"}', '{"\"La Riqueza de las Naciones\" (1776)","\"Teoría de los sentimientos morales\" (1759)"}', 0),
  ('1967e2e0-743c-44a4-b554-a2f68eca73fa', 'karl-marx', 'Karl Marx', 1818, 1883, 'Alemania', 'marxista', 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Karl_Marx_001.jpg', 'Los filósofos se han limitado a interpretar el mundo de diferentes maneras; lo que importa es transformarlo.', 'Karl Marx, Tesis sobre Feuerbach', 'Karl Marx fue un filósofo, economista, sociólogo y revolucionario alemán. Estudió derecho y filosofía en Bonn y Berlín. Junto con Friedrich Engels, desarrolló la teoría del materialismo histórico y el comunismo. Su obra más influyente, "El Capital" (Das Kapital), analiza las contradicciones del sistema capitalista y la lucha de clases.', '{"Teoría del valor-trabajo y plusvalía","Análisis de las relaciones de producción capitalista","Materialismo histórico como método de análisis","Concepto de lucha de clases","Crítica a la acumulación de capital"}', '{"\"El Capital\" (1867)","\"Manifiesto del Partido Comunista\" (1848)","\"Grundrisse\" (1857-1858)"}', 1),
  ('40a9c9cc-6017-42db-b833-c113abdb6a94', 'keynes', 'John Maynard Keynes', 1883, 1946, 'Reino Unido', 'keynesiana', 'https://upload.wikimedia.org/wikipedia/commons/6/66/John_Maynard_Keynes.jpg', 'En el largo plazo, todos estaremos muertos.', 'John Maynard Keynes', 'John Maynard Keynes fue un economista británico que revolucionó la teoría económica y las políticas públicas. Estudió matemáticas en Cambridge y trabajó para el Tesoro Británico durante la Primera Guerra Mundial. Su obra "Teoría General del Empleo, el Interés y el Dinero" (1936) sentó las bases de la macroeconomía moderna y justificó la intervención del Estado para estabilizar la economía.', '{"Teoría de la demanda agregada","Justificación de la política fiscal expansiva","Concepto de \"trampa de liquidez\"","Modelo IS-LM (con Hicks)","Fundación del FMI y Banco Mundial"}', '{"\"Teoría General del Empleo, el Interés y el Dinero\" (1936)","\"Tratado sobre la moneda\" (1930)"}', 2),
  ('b67e77a0-716d-4ce0-9bfc-e31429e38b35', 'friedman', 'Milton Friedman', 1912, 2006, 'Estados Unidos', 'monetarista', 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Milton_Friedman.jpg', 'La inflación es siempre y en todas partes un fenómeno monetario.', 'Milton Friedman', 'Milton Friedman fue un economista estadounidense y defensor del libre mercado. Obtuvo su doctorado en la Universidad de Chicago, donde fue profesor durante décadas. Ganó el Premio Nobel de Economía en 1976 por sus análisis del consumo, la historia monetaria y la complejidad de la estabilización política. Fue asesor de Ronald Reagan y Margaret Thatcher.', '{"Teoría monetarista de la inflación","Regla monetaria fija (k-percent rule)","Teoría del ingreso permanente","Crítica al keynesianismo","Voucher educativo y desregulación"}', '{"\"Capitalismo y Libertad\" (1962)","\"Una historia monetaria de Estados Unidos\" (1963)","\"Libre para elegir\" (1980)"}', 3),
  ('4afa3aec-5fe3-4417-98a6-fd457a76e14b', 'ricardo', 'David Ricardo', 1772, 1823, 'Reino Unido', 'clasica', 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Portrait_of_David_Ricardo_by_Thomas_Phillips.jpg', 'La utilidad no es la medida de los valores interchangeables, aunque sea absolutamente esencial para su existencia.', 'David Ricardo, Principios de Economía Política', 'David Ricardo fue un economista británico considerado uno de los padres de la economía clásica. Nacido en una familia judía de origen holandés, se hizo rico como agente de bolsa antes de dedicarse a la economía. Fue miembro del Parlamento británico. Su teoría de la ventaja comparativa sigue siendo fundamental en el comercio internacional.', '{"Teoría de la ventaja comparativa","Ley de rendimientos decrecientes","Teoría del valor-trabajo refinada","Análisis de la renta de la tierra","Principio de Say y flujo circular"}', '{"\"Principios de Economía Política y Tributación\" (1817)"}', 4),
  ('c7ba2586-b021-4c76-8432-e88d1bdba13b', 'marshall', 'Alfred Marshall', 1842, 1924, 'Reino Unido', 'neoclasica', 'https://upload.wikimedia.org/wikipedia/commons/8/82/Alfred_Marshall.jpg', 'Los economistas deben ser fríos como los cirujanos, aunque dispuestos, al fin, a derramar su sangre y sudor por la humanidad.', 'Alfred Marshall', 'Alfred Marshall fue un economista británico y principal representante de la escuela neoclásica. Estudió matemáticas en Cambridge, donde fue profesor durante muchos años. Su obra "Principios de Economía" (1890) fue el texto de economía más utilizado durante décadas. Desarrolló el análisis de oferta y demanda que usamos hoy.', '{"Análisis moderno de oferta y demanda","Concepto de elasticidad","Excedente del productor y consumidor","Curvas de indiferencia (con Edgeworth)","Distinción entre corto y largo plazo"}', '{"\"Principios de Economía\" (1890)"}', 5);

insert into public.casos_peru (id, slug, icono, eyebrow, titulo, cuerpo_md, concepto_aplicado, pregunta, orden)
values
  ('117bded2-1847-45d2-858a-2c2f65dfff2b', 'mineria-cobre-enfermedad-holandesa', 'box', 'ECONOMÍA EXTRACTIVA', 'El Cobre y la Enfermedad Holandesa', 'Perú es el segundo productor mundial de cobre. Las exportaciones mineras representan casi el **60% del valor total de exportaciones** del país. Sin embargo, depender de un solo recurso genera riesgos. Cuando el precio del cobre sube, ingresan muchísimos dólares a la economía peruana. Esto fortalece nuestra moneda (el Sol), lo que abarata las importaciones pero encarece y destruye la competitividad de otras industrias nacionales (como la textil o agrícola). Este fenómeno se conoce en macroeconomía como la **Enfermedad Holandesa**.', 'Enfermedad Holandesa (Tipo de Cambio Real)', '¿Qué políticas puede usar el gobierno para diversificar la economía más allá de la minería?', 0),
  ('9227e62f-b373-4a90-9719-e776d5abe950', 'milagro-economico-peruano', 'trending-up', 'MACROECONOMÍA HISTÓRICA', 'El "Milagro Económico" Peruano', 'A finales de los 80, el Perú sufrió una **hiperinflación que superó el 7,000% anual**. Sin embargo, durante las siguientes dos décadas, la implementación de políticas fiscales estrictas, la independencia del BCRP y la apertura al comercio internacional permitieron que el país lograra las tasas de inflación más bajas de la región y un crecimiento sostenido del PBI. Este caso es un ejemplo de manual sobre cómo la política monetaria ortodoxa y la eliminación de la maquinita de imprimir billetes pueden estabilizar una moneda a largo plazo.', 'Política Monetaria e Inflación', '¿Por qué la independencia del Banco Central es la clave para evitar otra hiperinflación?', 1),
  ('704f2b17-5488-4086-87ae-6ed0b347bc62', 'mercado-informal', 'users', 'MERCADO LABORAL', 'La Informalidad Laboral (70%)', 'El Perú presenta uno de los niveles más altos de informalidad laboral en América Latina, rondando el **70%**. Esto significa que 7 de cada 10 trabajadores no cuentan con beneficios sociales, seguro de salud formal ni CTS. Desde la microeconomía, esto ocurre porque los costos de formalización (impuestos, rigidez laboral) superan los beneficios percibidos por las pequeñas empresas. Es el clásico problema de un "Impuesto a la Formalidad".', 'Microeconomía: Costos Transaccionales', '¿Deberían reducirse los impuestos para fomentar la formalidad, o aumentar la fiscalización?', 2),
  ('f5abefb4-1f9f-45da-9ec7-2b5ae9cabfbc', 'boom-agroexportador', 'leaf', 'COMERCIO INTERNACIONAL', 'El Boom Agroexportador', 'Regiones como **Ica y La Libertad** han transformado desiertos en potencias exportadoras mundiales de arándanos, uvas y espárragos. Esto fue posible gracias a la Ley de Promoción Agraria, que redujo impuestos y flexibilizó contratos, atrayendo inversión privada masiva en tecnología de riego. Hoy en día, Perú es el exportador #1 de arándanos en el mundo, un ejemplo perfecto de las **ventajas comparativas dinámicas** en el comercio internacional.', 'Ventaja Comparativa y Competitiva', '¿Cómo afecta la eliminación reciente de la Ley Agraria a la ventaja competitiva de Perú?', 3);

insert into public.pensamiento_eventos (id, escuela, periodo, titulo, cuerpo_md, cita, figuras, orden)
values
  ('c0b433d7-46f7-4188-b965-eadc5711ca8d', 'preclasica', 'Siglos XVI – XVIII', 'Mercantilismo', 'La riqueza de una nación se mide por su acumulación de metales preciosos. Los Estados promueven exportaciones, restringen importaciones y colonizan para captar oro y plata — como la que salía del Perú virreinal hacia España.', 'Exportar más de lo que se importa: la balanza comercial favorable es el objetivo supremo.', '[{"nombre":"Thomas Mun"},{"nombre":"Jean-Baptiste Colbert"}]'::jsonb, 0),
  ('e64e09f5-1730-4fad-b68a-5fab920a3f4b', 'preclasica', '1750 – 1780', 'Fisiocracia', 'Primera escuela que se pensó a sí misma como "ciencia económica". Para los fisiócratas la única fuente de riqueza es la tierra y la agricultura; el famoso laissez faire nace aquí como crítica a la intervención mercantilista.', 'Existe un orden natural en la economía; el Estado debe dejar hacer, dejar pasar.', '[{"nombre":"François Quesnay"},{"nombre":"Turgot"}]'::jsonb, 1),
  ('6dd10264-5a08-4b2d-84b7-3b924c406816', 'clasica', '1776 – 1870', 'Escuela Clásica', 'Con La Riqueza de las Naciones (1776) nace la economía moderna. La riqueza proviene del trabajo y su división; los mercados se autorregulan mediante la "mano invisible". Ricardo aporta la ventaja comparativa, base de la teoría del comercio internacional.', 'El interés individual, coordinado por el mercado, produce bienestar colectivo.', '[{"nombre":"Adam Smith","economista_slug":"adam-smith"},{"nombre":"David Ricardo","economista_slug":"ricardo"},{"nombre":"T. R. Malthus"},{"nombre":"J. S. Mill"}]'::jsonb, 2),
  ('dd4e096d-44ad-498a-a6bc-a54606fc380a', 'marxista', '1848 – 1900', 'Marxismo', 'Marx toma la teoría del valor-trabajo de los clásicos y la vuelve contra el capitalismo: la ganancia proviene de la plusvalía extraída al trabajador. La historia avanza por el conflicto entre clases y los modos de producción se suceden por sus contradicciones internas.', 'No es la conciencia la que determina la vida, sino la vida material la que determina la conciencia.', '[{"nombre":"Karl Marx","economista_slug":"karl-marx"},{"nombre":"Friedrich Engels"}]'::jsonb, 3),
  ('7b15829d-f64c-4eb9-b9d6-6ecae499c874', 'neoclasica', '1870 – 1930', 'Marginalismo y Escuela Neoclásica', 'La "revolución marginalista" cambia la pregunta: el valor no viene del trabajo sino de la utilidad marginal. Marshall sintetiza oferta y demanda en el análisis de equilibrio parcial y nace la microeconomía que estudias hoy: elasticidades, excedentes, optimización.', 'El valor de un bien lo determina la utilidad de su última unidad consumida.', '[{"nombre":"Alfred Marshall","economista_slug":"marshall"},{"nombre":"W. S. Jevons"},{"nombre":"Carl Menger"},{"nombre":"Léon Walras"}]'::jsonb, 4),
  ('001d7d84-edab-45ae-af69-b5752bbc61c0', 'keynesiana', '1936 – 1970', 'Revolución Keynesiana', 'La Gran Depresión demuestra que los mercados pueden quedarse atascados con desempleo masivo. Keynes propone que la demanda agregada determina el producto en el corto plazo y que el Estado debe intervenir con política fiscal. Nace la macroeconomía moderna y modelos como el multiplicador-acelerador de Samuelson.', 'En el largo plazo, todos estaremos muertos: hay que actuar sobre la demanda hoy.', '[{"nombre":"J. M. Keynes","economista_slug":"keynes"},{"nombre":"Paul Samuelson"},{"nombre":"John Hicks"}]'::jsonb, 5),
  ('5bfd2c27-67cd-432b-95cb-6d20a78c81f0', 'moderna', '1960 – 1990', 'Monetarismo y Nueva Macroeconomía Clásica', 'Friedman revive la teoría cuantitativa: la inflación es "siempre y en todo lugar un fenómeno monetario". Lucas agrega expectativas racionales y critica el uso mecánico de modelos para diseñar políticas. Los bancos centrales independientes con metas de inflación — como el BCRP — son herederos de esta corriente.', 'La política monetaria estable importa más que la discrecionalidad del gobierno.', '[{"nombre":"Milton Friedman","economista_slug":"friedman"},{"nombre":"Robert Lucas"}]'::jsonb, 6),
  ('ec238128-edda-4889-bee8-6af23534d028', 'moderna', '1990 – Hoy', 'Economía Conductual y Síntesis Contemporánea', 'Kahneman y Thaler demuestran que las personas no siempre deciden racionalmente: sesgos, heurísticas y contexto importan. La macro actual combina rigideces keynesianas con microfundamentos neoclásicos (nueva síntesis), y la economía del desarrollo usa experimentos de campo para evaluar políticas contra la pobreza.', 'Los humanos reales no son el homo economicus de los libros de texto.', '[{"nombre":"Daniel Kahneman"},{"nombre":"Richard Thaler"},{"nombre":"Esther Duflo"}]'::jsonb, 7);

insert into public.escuelas (id, slug, nombre, figuras, color, orden)
values
  ('060487d6-f3c7-4d28-837e-b350a9416fc1', 'clasica', 'Clásica / Liberal', 'Smith · Ricardo · Hayek', '#00C8E8', 0),
  ('f971385f-659a-452d-97b2-8a511bbb0ed2', 'keynesiana', 'Keynesiana', 'Keynes · Samuelson · Krugman', '#34D399', 1),
  ('2f6194c0-ce68-4ea2-af53-c0adf4458a49', 'monetarista', 'Monetarista', 'Friedman · Lucas', '#F0A500', 2),
  ('750d88bb-b7fb-43bb-b5a9-a57b34ab5722', 'marxista', 'Marxista', 'Marx · Engels', '#FF4757', 3),
  ('5befd6d0-1d39-44f8-9c30-ce2491729dab', 'conductual', 'Conductual / Institucional', 'Kahneman · Thaler · North', '#A78BFA', 4);

insert into public.escenarios (id, slug, titulo, descripcion, orden)
values
  ('617f483c-8309-4725-a610-990fd31fc1af', 'recesion', 'Recesión y desempleo', 'La economía se contrae, cierran empresas y el desempleo sube. ¿Qué hacer?', 0),
  ('9ad20ebc-138b-4d58-b809-6fee82e8dbaa', 'inflacion', 'Inflación alta', 'Los precios suben mes a mes y el salario alcanza cada vez menos. ¿Cuál es la causa y la cura?', 1),
  ('544afa63-9475-4d7c-b61d-b8d18e079c5c', 'crisis', 'Crisis financiera', 'Quiebra un banco grande, el crédito se congela y el pánico se extiende al resto del sistema. ¿Cómo responder?', 2),
  ('8257fcd3-6257-47cf-899c-a150e6b1e239', 'desigualdad', 'Desigualdad creciente', 'El crecimiento no llega a todos: la brecha entre ricos y pobres se amplía año tras año. ¿Importa, y qué se hace?', 3);

insert into public.escenario_respuestas (id, escenario_id, escuela_id, diagnostico_md, receta_md, riesgo_md, frase)
values
  ('70c84904-675b-4bb2-98f3-2b3eee1c9c03', '617f483c-8309-4725-a610-990fd31fc1af', '060487d6-f3c7-4d28-837e-b350a9416fc1', 'La recesión es un ajuste: hubo malas inversiones o rigideces (salarios, regulaciones) que impiden que precios y salarios bajen para reequilibrar el mercado.', 'No intervenir en exceso. Flexibilizar mercados, dejar que los precios ajusten y que los recursos migren a usos más productivos. La economía se recupera sola.', 'Advierte que el estímulo estatal distorsiona precios, genera deuda y posterga el ajuste inevitable.', '"El mercado se limpia solo; la intervención solo prolonga la agonía."'),
  ('a4145109-552e-4a6b-95f0-75adb85a65aa', '617f483c-8309-4725-a610-990fd31fc1af', 'f971385f-659a-452d-97b2-8a511bbb0ed2', 'Hay una caída de la demanda agregada: familias y empresas dejan de gastar por pesimismo, y ese menor gasto destruye más empleo en espiral (la paradoja del ahorro).', 'Estímulo fiscal: inversión pública, transferencias y déficit temporal para reactivar la demanda. El multiplicador amplifica cada sol gastado.', 'Advierte que esperar el "ajuste natural" puede significar años de desempleo masivo y sufrimiento evitable.', '"El problema no es la oferta: es que nadie está gastando."'),
  ('7d8d11e0-0b23-4985-9685-6db8ebd95ed9', '617f483c-8309-4725-a610-990fd31fc1af', '2f6194c0-ce68-4ea2-af53-c0adf4458a49', 'Casi siempre hay detrás un error de política monetaria: el banco central dejó contraer la cantidad de dinero o subió tasas en mal momento (su lectura de 1929).', 'Política monetaria expansiva y predecible: bajar tasas, dar liquidez, y mantener una regla estable de crecimiento del dinero. Evitar la discrecionalidad fiscal.', 'Advierte que el gasto fiscal llega tarde, se politiza y deja deuda; la herramienta correcta es monetaria.', '"La Gran Depresión no la causó el mercado: la causó la Fed."'),
  ('18d71dfd-c04d-4209-8279-f1ce2c1f1e57', '617f483c-8309-4725-a610-990fd31fc1af', '750d88bb-b7fb-43bb-b5a9-a57b34ab5722', 'Las crisis son inherentes al capitalismo: sobreproducción, caída tendencial de la tasa de ganancia y subconsumo de los trabajadores generan colapsos cíclicos.', 'Las medidas dentro del sistema solo alivian síntomas. La solución de fondo exige cambiar las relaciones de propiedad y producción.', 'Advierte que cada rescate socializa pérdidas y privatiza ganancias, preparando la siguiente crisis más grande.', '"La crisis no es una falla del sistema: es el sistema funcionando."'),
  ('74ee96b3-18eb-4bd5-b4f2-2f4b4187eaf3', '617f483c-8309-4725-a610-990fd31fc1af', '5befd6d0-1d39-44f8-9c30-ce2491729dab', 'El pánico se retroalimenta: los "espíritus animales" (miedo, pesimismo contagioso) hacen que consumidores y empresas se paralicen más allá de lo que justifican los datos.', 'Restaurar confianza con señales creíbles y actuar rápido: garantías, comunicación clara, estabilizadores automáticos bien diseñados que operen sin depender de decisiones lentas.', 'Advierte que los modelos con agentes perfectamente racionales subestiman la profundidad y duración del pánico.', '"Las expectativas no son cálculo frío: son psicología colectiva."'),
  ('1c0a86e7-9ae3-48ca-a529-e139c7119ed8', '9ad20ebc-138b-4d58-b809-6fee82e8dbaa', '060487d6-f3c7-4d28-837e-b350a9416fc1', 'Exceso de dinero y de gasto público persiguiendo los mismos bienes. También pueden pesar restricciones de oferta creadas por regulación.', 'Disciplina fiscal, reglas claras y liberar la oferta: menos trabas para producir e importar. Que el mercado compita los precios a la baja.', 'Advierte contra controles de precios: generan escasez, colas y mercados negros.', '"No hay inflación sin un gobierno gastando de más detrás."'),
  ('630230d1-2aca-4c58-b1ea-ebd929dc645e', '9ad20ebc-138b-4d58-b809-6fee82e8dbaa', 'f971385f-659a-452d-97b2-8a511bbb0ed2', 'Depende del tipo: si es por demanda recalentada, la economía superó su capacidad; si es por costos (petróleo, alimentos, tipo de cambio), la fuente es externa.', 'Enfriar la demanda con política fiscal/monetaria si está recalentada; si es de costos, atacar el cuello de botella específico y proteger a los más vulnerables mientras pasa.', 'Advierte que subir tasas brutalmente ante una inflación de costos solo agrega recesión al problema.', '"Primero pregunta de dónde viene la inflación antes de recetar."'),
  ('5ad07d23-d1d7-4fa8-bde5-368d628e580c', '9ad20ebc-138b-4d58-b809-6fee82e8dbaa', '2f6194c0-ce68-4ea2-af53-c0adf4458a49', 'La inflación es siempre y en todo lugar un fenómeno monetario: demasiado dinero persiguiendo pocos bienes. El Perú de los ochenta es el ejemplo de libro.', 'Contraer el crecimiento del dinero, banco central independiente con meta de inflación explícita y creíble — exactamente el modelo que adoptó el BCRP en 2002.', 'Advierte que financiar déficits con emisión termina, tarde o temprano, en hiperinflación.', '"Controla la cantidad de dinero y controlarás la inflación."'),
  ('cdd3caf2-9fcd-4d5e-9685-0549eb026515', '9ad20ebc-138b-4d58-b809-6fee82e8dbaa', '750d88bb-b7fb-43bb-b5a9-a57b34ab5722', 'La inflación es también un conflicto distributivo: capital y trabajo pujan por su tajada del ingreso, y los precios suben cuando las empresas trasladan costos para proteger sus márgenes.', 'Atacar el poder de mercado y la especulación; acuerdos de precios e ingresos que definan quién absorbe el golpe, protegiendo el salario real.', 'Advierte que el ajuste "técnico" (subir tasas, enfriar empleo) siempre lo termina pagando el trabajador.', '"La pregunta no es cuánto suben los precios, sino quién paga el ajuste."'),
  ('949f6d94-e663-49dc-8781-8711d08bce6d', '9ad20ebc-138b-4d58-b809-6fee82e8dbaa', '5befd6d0-1d39-44f8-9c30-ce2491729dab', 'Las expectativas se desanclan: si la gente cree que los precios seguirán subiendo, remarca y exige aumentos por adelantado, y la inflación se vuelve profecía autocumplida.', 'Anclar expectativas con comunicación creíble del banco central; la credibilidad vale tanto como la tasa de interés. Evitar señales confusas del gobierno.', 'Advierte que una vez perdida la credibilidad, recuperarla cuesta años y mucha recesión.', '"La inflación también se combate en la cabeza de la gente."'),
  ('0f0bc60e-025c-4027-9d79-2d5520bd53ab', '544afa63-9475-4d7c-b61d-b8d18e079c5c', '060487d6-f3c7-4d28-837e-b350a9416fc1', 'Hubo riesgo moral: bancos que tomaron riesgos excesivos esperando ser rescatados, e incentivos distorsionados por garantías estatales y tasas artificialmente bajas.', 'Dejar quebrar a los insolventes (con protección solo al depositante pequeño). El castigo del mercado disciplina el riesgo futuro.', 'Advierte que cada rescate siembra la siguiente burbuja: "ganancias privadas, pérdidas públicas".', '"El capitalismo sin quiebra es como la religión sin infierno."'),
  ('4f4c44b5-3620-4839-92b3-76b792f4e15d', '544afa63-9475-4d7c-b61d-b8d18e079c5c', 'f971385f-659a-452d-97b2-8a511bbb0ed2', 'El pánico financiero es contagioso y autocumplido: bancos sanos pueden caer por corridas. Si el crédito se congela, la crisis financiera se vuelve crisis real (empleo, producción).', 'Intervención rápida y masiva: prestamista de última instancia, garantías de depósitos, recapitalización, y estímulo fiscal para sostener la demanda mientras el sistema sana.', 'Advierte que la inacción de 1929-1933 convirtió un crash bursátil en una década de depresión.', '"Primero apaga el incendio; después discute quién lo causó."'),
  ('59800bb6-346c-43ae-85d8-345e1af41612', '544afa63-9475-4d7c-b61d-b8d18e079c5c', '2f6194c0-ce68-4ea2-af53-c0adf4458a49', 'El peligro central es la contracción de la masa monetaria: cuando los bancos caen, el dinero se destruye y arrastra a toda la economía (la lección de Friedman sobre 1929).', 'El banco central debe inundar de liquidez el sistema sin dudar, bajar tasas y evitar a toda costa el colapso monetario. Los rescates fiscales son secundarios.', 'Advierte contra confundir crisis de liquidez (rescatable) con insolvencia (que debe purgarse).', '"Que quiebre un banco es tolerable; que colapse el dinero, no."'),
  ('4a0d3fba-a05a-4718-9766-a2b9c4eeba2b', '544afa63-9475-4d7c-b61d-b8d18e079c5c', '750d88bb-b7fb-43bb-b5a9-a57b34ab5722', 'La financiarización es la fase superior del problema: el capital, al no encontrar rentabilidad suficiente en la producción, se refugia en la especulación hasta que la burbuja estalla.', 'Control público del sistema financiero: la banca como servicio público, no como casino. Regular o socializar el crédito.', 'Advierte que rescatar bancos con dinero público mientras se ajusta el gasto social revela para quién funciona el Estado.', '"Socializan las pérdidas con la misma velocidad con que privatizaron las ganancias."'),
  ('5aeb61db-5f35-4724-806d-45d5566200b6', '544afa63-9475-4d7c-b61d-b8d18e079c5c', '5befd6d0-1d39-44f8-9c30-ce2491729dab', 'Manías, pánicos y manada: la burbuja se infló porque todos veían a todos ganar (exuberancia irracional) y estalla cuando el miedo se contagia más rápido que los fundamentos.', 'Regulación preventiva que asuma la irracionalidad: límites al apalancamiento, "frenos" automáticos, tests de estrés, y diseño de incentivos que penalicen el riesgo excesivo antes del estallido.', 'Advierte que suponer mercados financieros eficientes es el error que incuba cada crisis.', '"Los mercados pueden ser irracionales más tiempo del que tú puedes ser solvente."'),
  ('202d0996-317c-4adf-b843-027b7a88ab9c', '8257fcd3-6257-47cf-899c-a150e6b1e239', '060487d6-f3c7-4d28-837e-b350a9416fc1', 'Cierta desigualdad es natural y hasta necesaria: refleja diferencias de productividad, esfuerzo y riesgo, y los incentivos que mueven la innovación.', 'Igualdad de oportunidades, no de resultados: educación, estado de derecho y mercados abiertos. El crecimiento es la mejor política social (la marea levanta todos los botes).', 'Advierte que la redistribución excesiva mata incentivos, ahuyenta inversión y empobrece a todos.', '"Preocúpate por el tamaño de la torta antes que por las tajadas."'),
  ('e1006f64-351f-4f0d-b67e-eb30cf2ddc7d', '8257fcd3-6257-47cf-899c-a150e6b1e239', 'f971385f-659a-452d-97b2-8a511bbb0ed2', 'La desigualdad extrema es también un problema macroeconómico: los ricos ahorran proporcionalmente más, así que concentrar el ingreso debilita el consumo y la demanda agregada.', 'Impuestos progresivos, inversión pública en educación y salud, y protección social. Redistribuir también es estabilizar la economía.', 'Advierte que la desigualdad extrema erosiona la cohesión social y la propia estabilidad del sistema.', '"Una economía donde pocos pueden comprar es una economía frágil."'),
  ('244afb63-bc3d-4cae-9918-5ad76442c1b8', '8257fcd3-6257-47cf-899c-a150e6b1e239', '2f6194c0-ce68-4ea2-af53-c0adf4458a49', 'Ojo con el diagnóstico: parte de la desigualdad medida refleja etapas de vida y movilidad. Y la inflación —el impuesto más regresivo— golpea más al pobre que a nadie.', 'Estabilidad de precios ante todo, y en lo social, instrumentos de mercado: impuesto negativo a la renta (transferencias directas) o vouchers educativos en vez de burocracias.', 'Advierte que los programas estatales mal diseñados crean dependencia y capturan renta sin reducir pobreza.', '"Si quieres ayudar al pobre, dale dinero, no ministerios."'),
  ('1533a2e7-fe95-4aae-be77-403d2559572b', '8257fcd3-6257-47cf-899c-a150e6b1e239', '750d88bb-b7fb-43bb-b5a9-a57b34ab5722', 'La desigualdad no es una falla: es el resultado lógico de un sistema donde una clase posee los medios de producción y otra solo su fuerza de trabajo. La plusvalía se acumula arriba.', 'Cambiar la estructura de propiedad: fortalecer al trabajo organizado, socializar sectores estratégicos y desmercantilizar derechos básicos (salud, educación, vivienda).', 'Advierte que sin tocar la propiedad, toda redistribución es temporal y reversible.', '"No es que el sistema esté fallando en repartir: reparte exactamente como fue diseñado."'),
  ('bce3e7df-ae47-41c5-b374-d068aabe7a5d', '8257fcd3-6257-47cf-899c-a150e6b1e239', '5befd6d0-1d39-44f8-9c30-ce2491729dab', 'La pobreza también atrapa psicológicamente: la escasez consume capacidad mental, y las instituciones extractivas perpetúan las reglas de juego que bloquean la movilidad.', 'Instituciones inclusivas y políticas basadas en evidencia experimental (RCTs al estilo Duflo): transferencias condicionadas, nudges de ahorro, y reducir las barreras cognitivas y burocráticas al progreso.', 'Advierte contra las soluciones de pizarra que ignoran cómo decide la gente real en contextos de escasez.', '"Antes de juzgar las decisiones del pobre, entiende el contexto en que decide."');

insert into public.categorias_recursos (id, slug, nombre, icono, orden)
values
  ('57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'datos-oficiales-del-peru', 'Datos Oficiales del Perú', 'database', 0),
  ('4e8cd5f0-2637-4d1b-bb50-26c150060f2c', 'encuestas-para-investigacion', 'Encuestas para Investigación', 'clipboard-list', 1),
  ('5404aa82-1082-490a-a5f6-dd9f39feb288', 'libros-y-textos-recomendados', 'Libros y Textos Recomendados', 'book-open', 2),
  ('b803d3f2-6dd1-47fe-9e5b-e906d97f4fbd', 'cursos-y-plataformas', 'Cursos y Plataformas', 'graduation-cap', 3),
  ('dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'herramientas-de-investigacion', 'Herramientas de Investigación', 'wrench', 4),
  ('4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'investigacion-y-trabajos-academicos', 'Investigación y Trabajos Académicos', 'file-text', 5);

insert into public.recursos (id, categoria_id, titulo, tag, descripcion, highlight_label, highlight_value, url_externa, icono, orden)
values
  ('3d607a61-0ce0-40e3-bed6-50fddb43ab28', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'INEI', 'Estadísticas', 'Instituto Nacional de Estadística e Informática. Encuestas ENAHO, IPC, PBI, censos económicos y microdatos para investigación.', 'Indicadores disponibles', '+150 series', 'https://www.inei.gob.pe', 'database', 0),
  ('d46d8d8c-3dd4-4213-ab65-8e91782c57eb', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'BCRP', 'Monetario', 'Banco Central de Reserva del Perú. Reporte de inflación, tipo de cambio, tasas de interés, series temporales del PBI y más.', 'API disponible', 'Sí ✓', 'https://www.bcrp.gob.pe', 'database', 1),
  ('b288a8d6-aba5-4242-8d78-3f4d7497d5d3', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'BCRPData', 'Series estadísticas', 'Más de 10 mil series del BCRP: tipo de cambio, inflación, PBI, canon, crédito. Descargables en Excel y con API gratuita. La fuente número uno para tus trabajos empíricos.', null, null, 'https://estadisticas.bcrp.gob.pe', 'database', 2),
  ('fc4f6cc0-76e4-4b2f-8edc-b5947215fc91', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'MEF', 'Fiscal', 'Ministerio de Economía y Finanzas. Marco Macroeconómico Multianual, Presupuesto, Databook y datos fiscales.', 'Documentos', 'Informes anuales', 'https://www.mef.gob.pe', 'database', 3),
  ('7de2d369-ab06-4032-a82a-1eb19490d793', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'SBS', 'Financiero', 'Superintendencia de Banca, Seguros y AFP. Estadísticas del sistema financiero, mercado de valores y aseguradoras.', null, null, 'https://www.sbs.gob.pe', 'database', 4),
  ('3d8766f9-43b0-4f4f-93c4-81ca22736883', '57e86b7e-3dc2-4b77-8e61-0bb16d8d0b6f', 'Sunat', 'Tributario', 'Superintendencia Nacional de Aduanas y de Administración Tributaria. Datos de comercio exterior e impuestos.', null, null, 'https://www.sunat.gob.pe', 'database', 5),
  ('6b1aec03-2f6d-4017-a3dc-c50de25d24b9', '4e8cd5f0-2637-4d1b-bb50-26c150060f2c', 'ENAHO', 'Hogares', 'Encuesta Nacional de Hogares. Mide pobreza, empleo, ingresos, gasto y condiciones de vida. Datos desde 1994.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 0),
  ('5946a7e0-f1dd-45ce-8b7d-1c45e5f28545', '4e8cd5f0-2637-4d1b-bb50-26c150060f2c', 'ENADEF', 'Demografía', 'Encuesta Nacional de Demografía y Familia. Fecundidad, planificación familiar, salud reproductiva.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 1),
  ('702a5873-ba86-471a-b37b-1d8965a83946', '4e8cd5f0-2637-4d1b-bb50-26c150060f2c', 'Encuesta Industrial', 'Empresas', 'Encuesta Industrial Mensual. Producción industrial, capacidad instalada, empleo manufacturero.', null, null, 'https://www.inei.gob.pe', 'clipboard-list', 2),
  ('74632672-fd9d-45a7-a843-be39df98756b', '4e8cd5f0-2637-4d1b-bb50-26c150060f2c', 'ENPOVE', 'Pobreza', 'Encuesta de Pobreza y Vulnerabilidad. Pobreza monetaria y no monetaria, acceso a servicios.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 3),
  ('933b8d70-e522-4094-a233-a55b567f9a92', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'La Economía — CORE Econ (Gratis)', 'Introductorio', 'Texto universitario completo, gratuito y legal, con versión en español. Enseña economía con datos reales, desigualdad, medio ambiente e historia. Usado en cientos de universidades.', null, null, 'https://www.core-econ.org/the-economy/', 'book-open', 0),
  ('aaf4ad48-a9ce-4bd9-b090-62d0af45122a', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'La Riqueza de las Naciones (Gratis)', 'Clásico', 'Adam Smith. La obra fundacional de la economía moderna. Libre mercado, división del trabajo y mano invisible. Disponible gratis por ser obra de dominio público.', null, null, 'https://www.filosofia.org/cla/ads/ric00.htm', 'book-open', 1),
  ('c9ceaf1a-8aa1-483a-a6dc-695a24924ce0', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'OpenStax - Economía (Gratis)', 'Gratuito', 'Texto universitario gratuito en español. Cubre principios de micro y macroeconomía. Incluye ejercicios y casos.', null, null, 'https://openstax.org/details/books/economia-principios-1edicion', 'book-open', 2),
  ('4441d4d2-7466-4ea7-b974-c7a6772c53ef', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'Principios de Microeconomía', 'Intermedio', 'Mankiw. Análisis de oferta y demanda, mercados, consumidores, productores y fallos de mercado.', null, null, 'https://openstax.org/details/books/principios-de-microeconomia-4edicion', 'book-open', 3),
  ('5891a38f-a94d-4024-8c89-26f909e72ba8', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'Principios de Macroeconomía', 'Intermedio', 'Mankiw. PIB, inflación, desempleo, política fiscal y monetaria. Texto completo y actualizado.', null, null, 'https://openstax.org/details/books/principios-de-macroeconomia-4edicion', 'book-open', 4),
  ('4712ba41-13f0-42b9-bdb1-a1d81ce724dd', '5404aa82-1082-490a-a5f6-dd9f39feb288', 'Introduction to Econometrics with R (Gratis)', 'Avanzado', 'Libro online gratuito: regresión, MCO, inferencia y series de tiempo con código en R listo para replicar. Complemento del clásico de Wooldridge de tu biblioteca universitaria.', null, null, 'https://www.econometrics-with-r.org', 'book-open', 5),
  ('a82f06d6-90f0-4d50-817e-ce0c7b266fda', 'b803d3f2-6dd1-47fe-9e5b-e906d97f4fbd', 'Khan Academy', 'Gratuito', 'Cursos completos de micro y macroeconomía. Ejercicios interactivos y videos explicativos.', null, null, 'https://www.khanacademy.org/economics-finance-domain', 'graduation-cap', 0),
  ('01a4c7d3-572c-4f4b-8794-f908f6e030c3', 'b803d3f2-6dd1-47fe-9e5b-e906d97f4fbd', 'Coursera', 'Certificado', 'Cursos de universidades como Yale, Chicago, IMF. Certificados verificables.', null, null, 'https://www.coursera.org/browse/business/economics', 'graduation-cap', 1),
  ('e4b5b9be-7074-4e0d-8c25-3d12944fbefe', 'b803d3f2-6dd1-47fe-9e5b-e906d97f4fbd', 'edX', 'Universitario', 'Cursos de MIT, Harvard y otras universidades. Economía básica y avanzada.', null, null, 'https://www.edx.org/learn/economics', 'graduation-cap', 2),
  ('823a8180-711c-4572-8f4c-95bc81601c9c', 'b803d3f2-6dd1-47fe-9e5b-e906d97f4fbd', 'MIT OpenCourseWare', 'Gratuito', 'Material completo del MIT. Lecturas, tareas, exámenes y videos.', null, null, 'https://ocw.mit.edu/courses/economics/', 'graduation-cap', 3),
  ('b24de15a-8a8f-45fc-b92b-b14de17d33f1', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Calculadoras', 'De este sitio', 'Interés compuesto, VAN, TIR, prueba Z, prueba t de Student y ANOVA de una vía, con interpretación automática.', null, null, '/calculadoras', 'wrench', 0),
  ('e1179e81-1c8e-4fd3-9bea-7eb728df41f9', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Simulador Oferta-Demanda', 'De este sitio', 'Equilibrio de mercado, excedentes, impuestos y pérdida de peso muerto en vivo, más una calculadora de elasticidad.', null, null, '/simulador-oferta-demanda', 'wrench', 1),
  ('3b952417-f328-4960-b069-28ab078ce3c3', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Stata', 'Estadístico', 'Estándar en investigación económica. Regresión, paneles, series de tiempo, econometría.', null, null, 'https://www.stata.com', 'wrench', 2),
  ('f815a822-e6f0-4005-8614-2a177aca1eb8', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'R / RStudio', 'Gratuito', 'Lenguaje de programación estadística. Paquetes: econometrics, plm, AER.', null, null, 'https://posit.co/download/rstudio-desktop/', 'wrench', 3),
  ('5eac5000-bafd-4e9d-afd6-4cc33c700656', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Python', 'Gratuito', 'Con pandas, numpy, statsmodels, linearmodels. Ideal para big data y machine learning.', null, null, 'https://www.python.org', 'wrench', 4),
  ('9e8bf031-4dc3-4827-8ef2-e9f92e4c255b', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Gretl (Gratis)', 'Econometría', 'Software libre de econometría: MCO, series de tiempo, panel. Interfaz gráfica sencilla, ideal para cursos sin licencia de Stata.', null, null, 'https://gretl.sourceforge.net', 'wrench', 5),
  ('15209129-f9ad-4bf8-b4f8-24bd0bf0bb78', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'JASP (Gratis)', 'Estadística', 'Estadística con interfaz amigable estilo SPSS: pruebas de hipótesis, ANOVA, regresión. Perfecto para validar tus resultados de Statgraphics o Excel.', null, null, 'https://jasp-stats.org', 'wrench', 6),
  ('b5a63dce-7d28-454d-833d-6ce4e38b9730', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Google Scholar', 'Académico', 'Buscador de papers académicos. Acceso a artículos, tesis y libros de investigación.', null, null, 'https://scholar.google.com', 'wrench', 7),
  ('183b8c2e-8eec-4eae-848a-6c13f83371be', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Banco Mundial', 'Datos Globales', 'Indicadores de 200+ países. PIB, inflación, pobreza, educación, salud, comercio.', null, null, 'https://data.worldbank.org', 'wrench', 8),
  ('308d04e0-22a3-442a-b9c6-30adecd71d63', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'FMI', 'Internacional', 'Fondo Monetario Internacional. World Economic Outlook, datos financieros, proyecciones.', null, null, 'https://www.imf.org/en/Data', 'wrench', 9),
  ('f311adbf-5c8c-4678-b63a-0981c89b7938', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'FRED — St. Louis Fed', 'Datos globales', 'Cientos de miles de series económicas de EE.UU. y el mundo, con gráficos exportables. El estándar para comparar indicadores entre países.', null, null, 'https://fred.stlouisfed.org', 'wrench', 10),
  ('2e7e2274-f340-499a-b8ac-27a8dd3cd543', 'dd0c168b-4dda-433b-8b8f-0e402e9cc887', 'Our World in Data', 'Visualización', 'Datos y gráficos de largo plazo sobre pobreza, crecimiento, salud y medio ambiente. Excelente para dar contexto en tus papers.', null, null, 'https://ourworldindata.org', 'wrench', 11),
  ('ba29853b-6371-442e-a8bd-deb69af8160d', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'Zotero (Gratis)', 'Citas', 'Gestor de referencias: guarda fuentes con un clic y genera bibliografías en APA automáticamente en Word. Indispensable para trabajos grupales.', null, null, 'https://www.zotero.org', 'file-text', 0),
  ('39db6fe6-0bd9-45dd-af6f-511ad7a61a55', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'Guía Normas APA 7', 'Formato', 'Referencia rápida en español del formato APA: citas, referencias, tablas y figuras. Lo que todo profesor va a revisar primero.', null, null, 'https://normas-apa.org', 'file-text', 1),
  ('9452da87-bd32-4555-a0ab-7712f053df8b', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'Connected Papers', 'Literatura', 'Ingresa un paper y genera un grafo visual de la literatura relacionada. Ideal para armar el estado del arte de tu investigación.', null, null, 'https://www.connectedpapers.com', 'file-text', 2),
  ('3afcb2d6-bba2-482e-9816-d53ff9a703f0', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'IPE — Instituto Peruano de Economía', 'Perú', 'Análisis y datos de la economía peruana y sus regiones, incluido el índice de competitividad regional. Fuente citable y actualizada.', null, null, 'https://www.ipe.org.pe', 'file-text', 3),
  ('118b33b2-6130-4ec5-b278-a4582c17445f', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'GRADE', 'Perú', 'Grupo de Análisis para el Desarrollo: investigación académica sobre pobreza, educación, empleo y recursos naturales en el Perú. Publicaciones descargables.', null, null, 'https://www.grade.org.pe', 'file-text', 4),
  ('0ff31fc6-91a5-48e7-a12f-204805fea747', '4f73ec4b-2c10-45ec-af57-9ef4cda2957c', 'Revista Economía — PUCP', 'Académico', 'Revista académica peruana de acceso abierto con artículos arbitrados de teoría y economía aplicada. Buen modelo para tus propios papers.', null, null, 'https://revistas.pucp.edu.pe/index.php/economia', 'file-text', 5);

insert into public.indicadores (id, simbolo, etiqueta, valor, cambio, direccion, fuente, visible_en_ticker, visible_en_dashboard, orden)
values
  ('45119b0b-b463-47f2-942a-cee181465ee0', 'PEN/USD', 'Tipo de Cambio', 'S/ 3.402', '+0.08%', 'up', 'manual', true, true, 0),
  ('8ffe9c89-75c4-4bf1-91f0-6415a4635dae', 'BCRP-TASA-REF', 'Tasa de Interés de Referencia', '5.25%', 'Sin cambio', 'neutral', 'manual', true, true, 1),
  ('065fb633-18c1-4869-9242-317fd1f31d51', 'IPC-INFLACION', 'Inflación (IPC)', '2.4%', '▼ -0.1pp', 'down', 'manual', true, true, 2),
  ('4d9d0dcb-6dd4-4258-8b23-750c94ec6bfd', 'PBI-PERU', 'PBI Perú', '+3.9%', '▲ +2.3pp', 'up', 'manual', true, true, 3),
  ('9698ba00-f032-474b-96b1-429a16282003', 'DESEMPLEO-LIMA', 'Desempleo (Lima)', '6.8%', '▼ -0.3pp', 'down', 'manual', true, true, 4),
  ('e28d062e-f881-45e1-89f7-9d77029bb542', 'RIESGO-PAIS', 'Riesgo País (EMBI)', '168 pb', '▼ -4 pb', 'down', 'manual', true, true, 5);

insert into public.config (id, key, value, scope, description)
values
  ('b2f885bf-1ccf-4f8c-bf47-0dad632dd1cd', 'dashboard.pbi_trimestral', '{"labels":["Q1","Q2","Q3","Q4","Q1","Q2","Q3","Q4"],"data":[2.5,2.8,3,3.2,2.9,3.1,3,3.1]}'::jsonb, 'dashboard', 'Crecimiento del PIB, últimos 8 trimestres (%)'),
  ('3a931203-4934-41f8-aee5-a7f172fe205c', 'dashboard.ipc_mensual', '{"labels":["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],"data":[0.3,0.2,0.4,0.3,0.2,0.3,0.2,0.3,0.4,0.3,0.2,0.3]}'::jsonb, 'dashboard', 'Inflación mensual IPC, últimos 12 meses (%)'),
  ('611d54f8-d2a9-44ee-bbf2-9d997a3e2085', 'dashboard.historico', '[{"indicador":"PIB Trimestral","valor":"3.1%","periodo":"Q1 2026","variacion":"+0.3%"},{"indicador":"IPC Mensual","valor":"0.3%","periodo":"Jun 2026","variacion":"-0.1%"},{"indicador":"Tasa Referencial","valor":"4.75%","periodo":"Jun 2026","variacion":"-0.25%"},{"indicador":"Empleo Formal","valor":"73.8%","periodo":"Q1 2026","variacion":"+1.5%"},{"indicador":"Pobreza","valor":"25.8%","periodo":"2025","variacion":"-1.7%"}]'::jsonb, 'dashboard', 'Tabla de indicadores históricos del panel de datos');
