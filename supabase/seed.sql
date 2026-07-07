-- Datos de referencia para `supabase db reset` en desarrollo local.
-- Generado por scripts/migrate/generate-seed.mjs a partir del contenido
-- del sitio estático legado (../economia-academica). No editar a mano:
-- volver a correr `node scripts/migrate/generate-seed.mjs` tras cambiar
-- los extractores.

insert into public.materias (id, slug, nombre, descripcion, icono, color, orden)
values
  ('8713c9ec-e790-4d40-a741-c077d241b72c', 'macroeconomia', 'Macroeconomía', 'Entendiendo la economía a escala nacional y global', 'trending-up', '#00C8E8', 0),
  ('e142fd86-b538-40eb-a519-84c9f8256433', 'microeconomia', 'Microeconomía', 'Decisiones individuales y de empresas', 'scale', '#00C47A', 1),
  ('b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'estadistica', 'Estadística', 'Métodos estadísticos aplicados a la economía', 'chart-bar', '#A78BFA', 2),
  ('aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'matematicas', 'Matemáticas', 'Herramientas matemáticas para el análisis económico', 'sigma', '#F0A500', 3),
  ('418a1ac5-216d-41dc-8b03-4e0461af62f4', 'economia-politica', 'Economía Política', 'Sistemas económicos, regulación y desarrollo', 'landmark', '#34D399', 4);

insert into public.temas (id, materia_id, slug, titulo, body_md, tiene_herramienta, herramienta_ref, orden)
values
  ('4eb4e22f-f338-4629-bb3c-ec760204c285', '8713c9ec-e790-4d40-a741-c077d241b72c', 'producto-interno-bruto-pib', 'Producto Interno Bruto (PIB)', '**¿Qué es?** Valor total de todos los bienes y servicios finales producidos en un país durante un período determinado (generalmente un año o un trimestre).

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
  ('ffdaf3f1-c8a4-449b-b01a-03b78c03b1c7', '8713c9ec-e790-4d40-a741-c077d241b72c', 'inflacion', 'Inflación', '**¿Qué es?** Aumento sostenido y generalizado del nivel de precios de una economía.

**Causas:** por demanda (exceso de gasto), por costos (petróleo, salarios), monetaria (emisión excesiva), inercial (expectativas).

**Medición:** IPC (canasta familiar), deflactor del PIB, IPP (precios al productor). Inflación subyacente excluye alimentos y energía volátiles.

**Tipos:** moderada (<10%), galopante (10-50% mensual), hiperinflación (>50% mensual — Zimbabwe 2008: 79.6 mil millones %).

**Curva de Phillips:** relación inversa a corto plazo entre inflación y desempleo; a largo plazo es vertical.

> **Caso de Estudio: La Hiperinflación Peruana**
>
> Entre 1988 y 1990 el Perú superó el 7,000% anual de inflación. La emisión masiva de Intis para financiar el déficit público provocó que los precios subieran diariamente. Hoy, gracias al BCRP autónomo, la meta es 2% ± 1% anual.', false, null, 1),
  ('e2e53919-5f82-463a-b12e-e9d009a062aa', '8713c9ec-e790-4d40-a741-c077d241b72c', 'desempleo', 'Desempleo', '**¿Qué es?** Personas en edad de trabajar (PEA) que buscan empleo activamente pero no lo encuentran.

**Tasa de desempleo:** (Desempleados / PEA) × 100.

**Tipos:** friccional (entre empleos, normal ~2-3%), estructural (desajuste habilidades), cíclico (recesiones), estacional (agricultura, turismo).

**NAIRU:** tasa que no acelera la inflación (tasa natural = friccional + estructural).

**Ley de Okun:** por cada 1% que el desempleo supera la tasa natural, el PIB cae ~2%.

**Subempleo:** trabajadores que laboran menos horas de las deseadas o en empleos por debajo de su calificación.

> **Dato: Empleo en Perú**
>
> La PEA en Perú es de aproximadamente 18 millones de personas. La tasa de desempleo ronda el 6-7%, pero el subempleo afecta a más del 40% de trabajadores. La informalidad laboral supera el 70%.', false, null, 2),
  ('af4434cc-508a-4039-b026-ce258c4ef007', '8713c9ec-e790-4d40-a741-c077d241b72c', 'politica-fiscal', 'Política Fiscal', '**¿Qué es?** Uso del gasto público y los impuestos para influir en la actividad económica.

**Expansiva:** + gasto o − impuestos → estimula la demanda → + PIB y empleo (en recesiones).

**Contractiva:** − gasto o + impuestos → frena la demanda → controla inflación.

```
Multiplicador = 1 / (1 - PMC)
```

**Multiplicador fiscal:** cada sol de gasto genera más de un sol de actividad. Con PMC=0.8, el multiplicador es 5. En la práctica es 1.5–2.5 por fugas.

**Estabilizadores automáticos:** impuestos progresivos y seguro de desempleo suavizan el ciclo sin intervención explícita.

**Crowding out:** el gasto público eleva tasas de interés y reduce inversión privada.

**Déficit vs deuda:** déficit es flujo anual (gastos > ingresos); deuda es el stock acumulado.', false, null, 3),
  ('08ae4046-a8fe-4e55-b36d-64287e435b13', '8713c9ec-e790-4d40-a741-c077d241b72c', 'politica-monetaria', 'Política Monetaria', '**¿Qué es?** Control de la oferta monetaria y tasas de interés por el banco central para lograr estabilidad de precios y pleno empleo.

**Herramientas:** tasa de referencia, operaciones de mercado abierto (OMA), encaje bancario.

**Regla de Taylor:** i = r* + π + 0.5(π − π*) + 0.5(Y − Y*). Guía para fijar la tasa de interés.

**Mecanismos de transmisión:** tasa → crédito → consumo e inversión → PIB e inflación.

**No convencional:** Quantitative Easing (compra masiva de bonos), forward guidance (comunicación futura).

**Trampa de liquidez:** cuando tasas están en 0%, la política monetaria pierde efectividad.

> **BCRP**
>
> El Banco Central de Reserva del Perú es autónomo desde 1993. Su meta de inflación es 2% ± 1% y su tasa de referencia es la herramienta principal de política monetaria.', false, null, 4),
  ('b42abfc0-aae7-45d7-9090-90fe66a461ba', '8713c9ec-e790-4d40-a741-c077d241b72c', 'crecimiento-economico', 'Crecimiento Económico', '**¿Qué es?** Aumento sostenido de la capacidad productiva de un país (PIB real per cápita a largo plazo).

```
Y = A × F(K, L) → Cobb-Douglas: Y = A × K^α × L^(1−α)
```

**Modelo de Solow-Swan:** el crecimiento depende del capital (K), trabajo (L) y tecnología (A). Hay retornos decrecientes del capital. Sin cambio tecnológico, se llega a un estado estacionario.

**Contabilidad del crecimiento:** crecimiento del PIB = crecimiento K + crecimiento L + PTF (productividad total de factores).

**Factores clave:** capital físico, capital humano, tecnología e innovación, instituciones, comercio internacional.

**Convergencia económica:** países pobres crecen más rápido que ricos (si tienen instituciones similares). Corea del Sur: de nivel africano en 1960 a comparable con España hoy.

**Regla del 70:** 70 / tasa de crecimiento anual = años para duplicar el PIB. Ej: 3% → 23 años.', false, null, 5),
  ('99d6aa60-74c5-46a7-8c78-1c82a48dadd3', '8713c9ec-e790-4d40-a741-c077d241b72c', 'tipo-de-cambio', 'Tipo de Cambio', '**¿Qué es?** Precio de una moneda expresado en términos de otra. Ej: 1 USD = 3.75 PEN.

**Regímenes cambiarios:** fijo (banco central fija el valor), fluctuante (mercado determina), bandas, dolarización.

**Determinantes:** inflación relativa, tasas de interés, balanza comercial, expectativas, especulación.

**Paridad del Poder Adquisitivo (PPA):** el tipo de cambio debería igualar precios de canastas idénticas entre países (ley de un solo precio). Ej: Big Mac Index.

**Efectos de una depreciación:** exportaciones más baratas y competitivas, importaciones más caras (inflación importada).

> **Contexto Peruano**
>
> Perú tiene un régimen de tipo de cambio fluctuante. El BCRP interviene para evitar volatilidad excesiva, pero no fija un nivel. Las remesas del exterior y los precios del cobre afectan significativamente al tipo de cambio.', false, null, 6),
  ('020da83f-224d-4c05-9fec-8281343a6cfa', '8713c9ec-e790-4d40-a741-c077d241b72c', 'balanza-de-pagos', 'Balanza de Pagos', '**¿Qué es?** Registro de todas las transacciones entre residentes de un país y el resto del mundo.

**Estructura:** cuenta corriente (bienes, servicios, rentas, transferencias), cuenta de capital, cuenta financiera (IED, portafolio, reservas).

**Principio:** Cuenta corriente + Cuenta de capital + Cuenta financiera = 0.

**Condición Marshall-Lerner:** una depreciación mejora la balanza comercial si la suma de elasticidades de exportaciones e importaciones > 1.

**Efecto J-curva:** tras una depreciación, la balanza primero empeora y luego mejora.

**Trilema de Mundell-Fleming:** tipo de cambio fijo, libre movilidad de capitales y política monetaria autónoma: solo puedes elegir 2 de 3.', false, null, 7),
  ('31e72418-8442-47df-8959-4c54f9b09868', '8713c9ec-e790-4d40-a741-c077d241b72c', 'deuda-publica', 'Deuda Pública', '**¿Qué es?** Dinero que el gobierno debe a prestamistas, acumulación de déficits fiscales pasados.

**Interna vs externa:** interna en moneda local (menos riesgosa), externa en moneda extranjera (más riesgosa).

**Indicadores:** Deuda/PIB (alerta >60% para emergentes), servicio de deuda/ingresos fiscales, déficit primario.

**Equivalencia Ricardiana:** si el gobierno se endeuda, los ciudadanos anticipan futuros impuestos y ahorran más (efecto neutro en la práctica parcial).

**Riesgos:** deuda crece más que el PIB → insostenible; riesgo cambiario; prima de riesgo país alta → menor inversión; default (Argentina 2001, Grecia 2012).

> **Perú vs Mundo**
>
> Perú: deuda pública ≈ 35% del PIB (baja), mayormente en soles y a tasa fija. Japón: >260% del PIB pero mayormente interna y en yenes.', false, null, 8),
  ('5f5a0701-5f7e-4211-ad4e-e9a0ff5e882e', '8713c9ec-e790-4d40-a741-c077d241b72c', 'oferta-y-demanda-agregada', 'Oferta y Demanda Agregada', '**Demanda Agregada (DA):** DA = C + I + G + (X − M). Pendiente negativa (a mayor nivel de precios, menor poder adquisitivo).

**Oferta Agregada (OA):** corto plazo (pendiente positiva — salarios rígidos), largo plazo (vertical — nivel potencial).

**Shocks de demanda:** cambios en consumo, inversión o gasto desplazan la DA.

**Shocks de oferta:** cambios en costos desplazan la OA. Shock negativo → **estanflación** (menor PIB + mayor inflación). Ej: petróleo 1973, 2022.

**Trampa de liquidez (Keynes):** con tasas en 0%, solo la política fiscal funciona.', false, null, 9),
  ('8de5f04f-9615-426c-98f5-b3b29b1cdbfb', '8713c9ec-e790-4d40-a741-c077d241b72c', 'modelos-macroeconomicos', 'Modelos Macroeconómicos', '**Keynesiano (Keynes, 1936):** la demanda agregada determina la actividad. El gobierno debe intervenir. Dio origen a la macroeconomía moderna.

**Clásico/Neoclásico (Smith, Say, Marshall):** los mercados se autorregulan. Ley de Say: la oferta crea su propia demanda.

**Monetarista (Friedman, 1960s):** la inflación es siempre un fenómeno monetario. Propone regla monetaria fija.

**Expectativas Racionales (Lucas, Sargent):** la gente anticipa políticas. Solo shocks inesperados afectan el PIB real.

**Síntesis Neoclásica (Samuelson, Hicks):** keynesianismo a corto plazo + clásicos a largo plazo. Modelo IS-LM.

**Nuevo Keynesianismo (Mankiw, Stiglitz):** microfundamentos para rigideces de precios (costos de menú, contratos).

**RBC (Kydland, Prescott):** los ciclos son causados por shocks tecnológicos, no por fallos de mercado.

**DSGE:** modelos modernos que integran expectativas racionales y shocks estocásticos, usados por bancos centrales.', false, null, 10),
  ('501a46f4-ee09-4d04-ad2a-2bcffdfe5555', '8713c9ec-e790-4d40-a741-c077d241b72c', 'ciclos-economicos', 'Ciclos Económicos', '**¿Qué son?** Fluctuaciones periódicas de la actividad económica alrededor de su tendencia de largo plazo.

**Fases:** expansión (auge) → pico → recesión (contracción) → fondo (valle).

**Tipos:** Kitchin (3-5 años, inventarios), Juglar (7-11 años, inversión), Kuznets (15-25 años, construcción), Kondratieff (45-60 años, revoluciones tecnológicas).

**Causas:** keynesiana (demanda agregada), monetaria (oferta monetaria), Schumpeter (innovación), RBC (shocks tecnológicos), política (ciclo electoral).

**Indicadores:** adelantados (confianza, bolsa), coincidentes (PIB, empleo), rezagados (desempleo, inflación).

**Ejemplo — Crisis 2008:** expansión 2003-2007, pico 2007, recesión 2008-2009 (Lehman Brothers), recuperación desde 2010.

> **Ciclos en Perú**
>
> Los ciclos peruanos están ligados a los precios de materias primas (cobre, oro). Cuando suben, hay auge; cuando bajan, recesión. También afectan El Niño y la inversión privada.', false, null, 11),
  ('b10d6cb7-5e64-4579-a067-24cab84745ac', '8713c9ec-e790-4d40-a741-c077d241b72c', 'autoevaluacion', 'Autoevaluación', 'Pon a prueba lo que aprendiste en este curso con un quiz rápido.', true, 'quiz-macro', 12),
  ('b3ddc5be-37b5-4375-aadd-930eaa28090e', 'e142fd86-b538-40eb-a519-84c9f8256433', 'ley-de-oferta-y-demanda', 'Ley de Oferta y Demanda', '- **Ley de demanda:** A mayor precio, menor cantidad demandada (y viceversa)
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
  ('d9520b0b-3f0d-4503-98f4-70142bcf8c04', 'e142fd86-b538-40eb-a519-84c9f8256433', 'elasticidad', 'Elasticidad', '- **¿Qué mide?** Qué tanto responde la cantidad a cambios en precio o ingreso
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
  ('f3ad86eb-0448-4a82-b040-437aa6701d8c', 'e142fd86-b538-40eb-a519-84c9f8256433', 'utilidad-y-consumidor', 'Utilidad y Consumidor', '- **Utilidad:** Satisfacción que obtienes de consumir un bien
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
  ('99f74e1b-783e-4602-b2c3-5b1a8477deb8', 'e142fd86-b538-40eb-a519-84c9f8256433', 'costos-de-produccion', 'Costos de Producción', '- **Costos fijos:** No cambian con la producción (alquiler, maquinaria)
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
  ('19c0b571-46e8-4f64-9372-fb3c2e5fc09f', 'e142fd86-b538-40eb-a519-84c9f8256433', 'estructuras-de-mercado', 'Estructuras de Mercado', '- **Competencia perfecta:**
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
  ('ceb6e3db-832f-4cc8-b834-9d883a9b2f78', 'e142fd86-b538-40eb-a519-84c9f8256433', 'fallos-de-mercado', 'Fallos de Mercado', '- **¿Qué es?** Cuando el mercado libre no asigna recursos eficientemente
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
  ('efa92ef1-3c4f-4c0e-b409-4aeaf437dadd', 'e142fd86-b538-40eb-a519-84c9f8256433', 'teoria-del-consumidor', 'Teoría del Consumidor', '- **Restricción presupuestaria:** Px·X + Py·Y = I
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
  ('a8a864de-1c3c-425d-953f-64efdc959c68', 'e142fd86-b538-40eb-a519-84c9f8256433', 'teoria-de-la-empresa', 'Teoría de la Empresa', '- **Función de producción:** Q = f(L, K)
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
  ('6efabfc0-b514-48db-a0ab-b2707d59ef3a', 'e142fd86-b538-40eb-a519-84c9f8256433', 'mercados-de-factores', 'Mercados de Factores', '- **¿Qué son?** Donde se determinan los precios de los factores de producción (trabajo, capital, tierra)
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
  ('6ca0864c-0348-412b-837a-6144aa731fd2', 'e142fd86-b538-40eb-a519-84c9f8256433', 'bienestar-y-eficiencia', 'Bienestar y Eficiencia', '- **Excedente del consumidor:**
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
  ('d5ee0852-dc70-4ab0-83fa-c69f4f52074e', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'medidas-de-tendencia-central', 'Medidas de Tendencia Central', '- **Media (promedio):** Suma de todos los valores dividida entre la cantidad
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
  ('82c75b48-1597-4eb2-8d8b-06b89bab9c7a', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'medidas-de-dispersion', 'Medidas de Dispersión', '- **Rango:** Diferencia entre el valor máximo y mínimo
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
  ('90e0b958-6ca4-4c08-bd8b-bf8d2f136e81', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'probabilidad-basica', 'Probabilidad Básica', '- **¿Qué es?** Posibilidad de que ocurra un evento (0 a 1, o 0% a 100%)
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
  ('d32ccdf5-3426-4b77-a3d5-3605bb485351', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'distribuciones-de-probabilidad', 'Distribuciones de Probabilidad', '- **Distribución binomial:** Éxitos en n ensayos independientes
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
  ('a6806982-7ef8-476d-99f7-0adb19e63cb0', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'muestreo', 'Muestreo', '- **¿Por qué muestrear?** Censar toda la población es costoso/imposible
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
  ('d0a0bba0-d3b5-4a8c-a2ee-ced0d17412c2', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'inferencia-estadistica', 'Inferencia Estadística', '- **¿Qué es?** Hacer conclusiones sobre una población a partir de una muestra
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
  ('fd4363cb-d5b9-4cb2-a242-da934f8fc0a7', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'regresion-lineal', 'Regresión Lineal', '- **¿Qué es?** Modelar la relación entre dos variables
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
  ('5ac369fa-704d-4305-8f50-12ba4aa5c9c3', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'regresion-multiple', 'Regresión Múltiple', '- **¿Qué es?** Modelar Y con múltiples variables independientes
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
  ('6eed9b1d-3b18-4fdc-bc50-6cf7603cbcfc', 'b56d0309-a7ba-44c4-84fd-e69aac708ae5', 'series-de-tiempo', 'Series de Tiempo', '- **¿Qué son?** Datos ordenados cronológicamente (PIB mensual, inflación anual)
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
  ('741f7407-c753-425f-a9ca-462fc3ee4e41', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'limites-y-derivadas', 'Límites y Derivadas', '- **Límite:** Valor al que se acerca una función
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
  ('63773ea8-66db-42d0-82ac-e566ce7d64a8', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'integrales', 'Integrales', '- **¿Qué es?** Operación inversa de la derivada (área bajo la curva)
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
  ('abd98aa3-d3cc-4bd5-851a-71ac0e149f03', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'optimizacion', 'Optimización', '- **¿Para qué?** Encontrar máximos y mínimos (maximizar beneficios, minimizar costos)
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
  ('b7d84369-7325-4d7f-a5a3-9026cf298659', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'algebra-lineal', 'Álgebra Lineal', '- **Matrices:** Arreglos de números en filas y columnas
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
  ('094e58cf-dcde-408d-964b-945d2d20961d', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'ecuaciones-diferenciales', 'Ecuaciones Diferenciales', '- **¿Qué son?** Ecuaciones con derivadas de funciones desconocidas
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
  ('a0cc576f-1392-41fe-9b18-12ce9aaaea79', 'aa7ceed1-61bb-42c0-bd72-ea9ca962f4d6', 'analisis-de-series-de-tiempo', 'Análisis de Series de Tiempo', '- **¿Qué es?** Datos ordenados cronológicamente (PIB mensual, inflación anual)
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
  ('8d13b697-99d7-497b-9f8a-26ed688fd47d', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'sistemas-economicos', 'Sistemas Económicos', '- **Capitalismo:**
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
  ('5503de52-a820-4caa-b404-172f11a0a88f', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'rol-del-estado-en-la-economia', 'Rol del Estado en la Economía', '- **¿Para qué interviene el Estado?**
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
  ('a12efa84-b5cd-4f4c-b309-1382d1463832', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'comercio-internacional', 'Comercio Internacional', '- **¿Por qué comercian los países?**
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
  ('8c0816ce-22be-4502-a9e5-dd1b08f790c2', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'globalizacion', 'Globalización', '- **¿Qué es?** Integración económica, cultural y política a nivel mundial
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
  ('62b4ad5f-6f3e-4095-9a90-79f38a54bd69', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'desarrollo-economico', 'Desarrollo Económico', '- **Crecimiento vs desarrollo:**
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
  ('df4b2438-9095-4671-88a1-5da8c0c83034', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'economia-del-bienestar', 'Economía del Bienestar', '- **¿Qué estudia?** Cómo asignar recursos para maximizar el bienestar social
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
  ('14653f25-d183-4300-8857-c9114f83344b', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'pobreza-y-desigualdad', 'Pobreza y Desigualdad', '- **Pobreza absoluta:** No tener para necesidades básicas (comida, techo)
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
  ('cbe3a848-5195-42a4-bdee-403e53e754f8', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'sistema-tributario', 'Sistema Tributario', '- **¿Qué es?** Conjunto de impuestos que recauda el gobierno para financiar sus gastos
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
  ('f28daadb-d582-4c77-aa8f-79aec6068f50', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'economia-del-desarrollo', 'Economía del Desarrollo', '- **¿Qué estudia?** Por qué algunos países son ricos y otros pobres, y cómo lograr el desarrollo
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
  ('8a957dc5-283d-4e92-9a42-251ac8b3a112', '418a1ac5-216d-41dc-8b03-4e0461af62f4', 'instituciones-y-crecimiento', 'Instituciones y Crecimiento', '- **¿Por qué importan las instituciones?**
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
  ('341a8f80-c187-4943-9790-be0860a8f8b7', 'adam-smith', 'Adam Smith', 1723, 1790, 'Escocia', 'clasica', 'https://upload.wikimedia.org/wikipedia/commons/0/0a/AdamSmith.jpg', 'No es de la benevolencia del carnicero, del cervecero o del panadero que esperamos obtener lo que necesitamos, sino de la consideración que tienen por su propio interés.', 'Adam Smith, La Riqueza de las Naciones', 'Adam Smith es considerado el padre de la economía moderna. Nacido en Kirkcaldy, Escocia, estudió en la Universidad de Glasgow y Oxford. Fue profesor de lógica y luego de filosofía moral. Su obra más importante, "Una investigación sobre la naturaleza y causas de la riqueza de las naciones" (1776), sentó las bases del liberalismo económico y la economía clásica.', '{"Teoría de la \"mano invisible\" del mercado","División del trabajo como fuente de productividad","Libre comercio y ventaja absoluta","Teoría del valor-trabajo","Capitalismo de laissez-faire"}', '{"\"La Riqueza de las Naciones\" (1776)","\"Teoría de los sentimientos morales\" (1759)"}', 0),
  ('1399cec8-1f76-4b07-898c-aaf67e06ab8a', 'karl-marx', 'Karl Marx', 1818, 1883, 'Alemania', 'marxista', 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Karl_Marx_001.jpg', 'Los filósofos se han limitado a interpretar el mundo de diferentes maneras; lo que importa es transformarlo.', 'Karl Marx, Tesis sobre Feuerbach', 'Karl Marx fue un filósofo, economista, sociólogo y revolucionario alemán. Estudió derecho y filosofía en Bonn y Berlín. Junto con Friedrich Engels, desarrolló la teoría del materialismo histórico y el comunismo. Su obra más influyente, "El Capital" (Das Kapital), analiza las contradicciones del sistema capitalista y la lucha de clases.', '{"Teoría del valor-trabajo y plusvalía","Análisis de las relaciones de producción capitalista","Materialismo histórico como método de análisis","Concepto de lucha de clases","Crítica a la acumulación de capital"}', '{"\"El Capital\" (1867)","\"Manifiesto del Partido Comunista\" (1848)","\"Grundrisse\" (1857-1858)"}', 1),
  ('292f66b7-278f-48ed-8a15-4b17771161f8', 'keynes', 'John Maynard Keynes', 1883, 1946, 'Reino Unido', 'keynesiana', 'https://upload.wikimedia.org/wikipedia/commons/6/66/John_Maynard_Keynes.jpg', 'En el largo plazo, todos estaremos muertos.', 'John Maynard Keynes', 'John Maynard Keynes fue un economista británico que revolucionó la teoría económica y las políticas públicas. Estudió matemáticas en Cambridge y trabajó para el Tesoro Británico durante la Primera Guerra Mundial. Su obra "Teoría General del Empleo, el Interés y el Dinero" (1936) sentó las bases de la macroeconomía moderna y justificó la intervención del Estado para estabilizar la economía.', '{"Teoría de la demanda agregada","Justificación de la política fiscal expansiva","Concepto de \"trampa de liquidez\"","Modelo IS-LM (con Hicks)","Fundación del FMI y Banco Mundial"}', '{"\"Teoría General del Empleo, el Interés y el Dinero\" (1936)","\"Tratado sobre la moneda\" (1930)"}', 2),
  ('5b7d5b50-5108-4aa7-bc4d-a0e326bf01bf', 'friedman', 'Milton Friedman', 1912, 2006, 'Estados Unidos', 'monetarista', 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Milton_Friedman.jpg', 'La inflación es siempre y en todas partes un fenómeno monetario.', 'Milton Friedman', 'Milton Friedman fue un economista estadounidense y defensor del libre mercado. Obtuvo su doctorado en la Universidad de Chicago, donde fue profesor durante décadas. Ganó el Premio Nobel de Economía en 1976 por sus análisis del consumo, la historia monetaria y la complejidad de la estabilización política. Fue asesor de Ronald Reagan y Margaret Thatcher.', '{"Teoría monetarista de la inflación","Regla monetaria fija (k-percent rule)","Teoría del ingreso permanente","Crítica al keynesianismo","Voucher educativo y desregulación"}', '{"\"Capitalismo y Libertad\" (1962)","\"Una historia monetaria de Estados Unidos\" (1963)","\"Libre para elegir\" (1980)"}', 3),
  ('f777268c-e9b0-4c98-9a9b-8d222c84e293', 'ricardo', 'David Ricardo', 1772, 1823, 'Reino Unido', 'clasica', 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Portrait_of_David_Ricardo_by_Thomas_Phillips.jpg', 'La utilidad no es la medida de los valores interchangeables, aunque sea absolutamente esencial para su existencia.', 'David Ricardo, Principios de Economía Política', 'David Ricardo fue un economista británico considerado uno de los padres de la economía clásica. Nacido en una familia judía de origen holandés, se hizo rico como agente de bolsa antes de dedicarse a la economía. Fue miembro del Parlamento británico. Su teoría de la ventaja comparativa sigue siendo fundamental en el comercio internacional.', '{"Teoría de la ventaja comparativa","Ley de rendimientos decrecientes","Teoría del valor-trabajo refinada","Análisis de la renta de la tierra","Principio de Say y flujo circular"}', '{"\"Principios de Economía Política y Tributación\" (1817)"}', 4),
  ('e1ac6dcc-9d2f-4056-b276-ff77b1b74319', 'marshall', 'Alfred Marshall', 1842, 1924, 'Reino Unido', 'neoclasica', 'https://upload.wikimedia.org/wikipedia/commons/8/82/Alfred_Marshall.jpg', 'Los economistas deben ser fríos como los cirujanos, aunque dispuestos, al fin, a derramar su sangre y sudor por la humanidad.', 'Alfred Marshall', 'Alfred Marshall fue un economista británico y principal representante de la escuela neoclásica. Estudió matemáticas en Cambridge, donde fue profesor durante muchos años. Su obra "Principios de Economía" (1890) fue el texto de economía más utilizado durante décadas. Desarrolló el análisis de oferta y demanda que usamos hoy.', '{"Análisis moderno de oferta y demanda","Concepto de elasticidad","Excedente del productor y consumidor","Curvas de indiferencia (con Edgeworth)","Distinción entre corto y largo plazo"}', '{"\"Principios de Economía\" (1890)"}', 5);

insert into public.casos_peru (id, slug, icono, eyebrow, titulo, cuerpo_md, concepto_aplicado, pregunta, orden)
values
  ('dcede9b7-b2ef-4d3d-bc98-2f83472524c2', 'mineria-y-canon-el-motor-del-sur', 'mountain', 'Caso 1 · Arequipa', 'Minería y canon: el motor del sur', 'El Perú es uno de los principales productores mundiales de cobre, y Cerro Verde —en Arequipa— es una de las minas más grandes del país. A través del canon minero, la mitad del impuesto a la renta se transfiere a los gobiernos regionales.', 'economía de enclave, renta del recurso natural.', 'Si el precio del cobre cae 30%, ¿qué pasa con el canon?', 0),
  ('c792bdb7-c24e-48c5-b155-eeca6b829836', 'el-bcrp-y-las-metas-de-inflacion', 'landmark', 'Caso 2 · Política monetaria', 'El BCRP y las metas de inflación', 'Desde 2002 el Banco Central opera con metas explícitas de inflación (1% a 3% anual).', 'teoría cuantitativa del dinero, expectativas.', '¿Por qué un banco central independiente logra inflaciones más bajas?', 1),
  ('f1b6d620-9243-465e-abdf-b9062940e8b6', 'dolarizacion-parcial-y-flotacion-sucia', 'banknote', 'Caso 3 · Tipo de cambio', 'Dolarización parcial y flotación sucia', 'El BCRP interviene comprando o vendiendo dólares para suavizar movimientos bruscos.', 'mercado cambiario, flotación administrada.', 'Si la Fed sube su tasa, ¿hacia dónde tiende el sol/dólar?', 2),
  ('f6dbfdd4-23c5-474d-acad-a40ab8199470', 'informalidad-la-regla-no-la-excepcion', 'users', 'Caso 4 · Mercado laboral', 'Informalidad: la regla, no la excepción', '7 de cada 10 trabajadores peruanos laboran en la informalidad.', 'costos de transacción, fallas institucionales.', '¿Bajar impuestos a las mypes reduciría la informalidad?', 3),
  ('c5aad4c4-7b31-440c-a7c5-c5c695db9c87', 'el-boom-agroexportador', 'sprout', 'Caso 5 · Comercio exterior', 'El boom agroexportador', 'La costa peruana es potencia mundial en arándanos, uvas y paltas.', 'ventaja comparativa ricardiana.', '¿Por qué al Perú le conviene exportar arándanos en noviembre?', 4);

insert into public.pensamiento_eventos (id, escuela, periodo, titulo, cuerpo_md, cita, figuras, orden)
values
  ('8789773e-9085-4e1a-94dd-6a286b6aeb45', 'preclasica', 'Siglos XVI – XVIII', 'Mercantilismo', 'La riqueza de una nación se mide por su acumulación de metales preciosos. Los Estados promueven exportaciones, restringen importaciones y colonizan para captar oro y plata — como la que salía del Perú virreinal hacia España.', 'Exportar más de lo que se importa: la balanza comercial favorable es el objetivo supremo.', '["Thomas Mun","Jean-Baptiste Colbert"]'::jsonb, 0),
  ('931d42f5-2c22-437e-8c3e-1e438ddbafd0', 'preclasica', '1750 – 1780', 'Fisiocracia', 'Primera escuela que se pensó a sí misma como "ciencia económica". Para los fisiócratas la única fuente de riqueza es la tierra y la agricultura; el famoso laissez faire nace aquí como crítica a la intervención mercantilista.', 'Existe un orden natural en la economía; el Estado debe dejar hacer, dejar pasar.', '["François Quesnay","Turgot"]'::jsonb, 1),
  ('845eca35-18f8-4015-8021-87874100d0ba', 'clasica', '1776 – 1870', 'Escuela Clásica', 'Con La Riqueza de las Naciones (1776) nace la economía moderna. La riqueza proviene del trabajo y su división; los mercados se autorregulan mediante la "mano invisible". Ricardo aporta la ventaja comparativa, base de la teoría del comercio internacional.', 'El interés individual, coordinado por el mercado, produce bienestar colectivo.', '["Adam Smith","David Ricardo","T. R. Malthus","J. S. Mill"]'::jsonb, 2),
  ('9e274d20-b5cf-42c2-821f-8312739ea05e', 'marxista', '1848 – 1900', 'Marxismo', 'Marx toma la teoría del valor-trabajo de los clásicos y la vuelve contra el capitalismo: la ganancia proviene de la plusvalía extraída al trabajador. La historia avanza por el conflicto entre clases y los modos de producción se suceden por sus contradicciones internas.', 'No es la conciencia la que determina la vida, sino la vida material la que determina la conciencia.', '["Karl Marx","Friedrich Engels"]'::jsonb, 3),
  ('6f28cb1d-5bfc-41fb-8843-9e88d8a4b717', 'neoclasica', '1870 – 1930', 'Marginalismo y Escuela Neoclásica', 'La "revolución marginalista" cambia la pregunta: el valor no viene del trabajo sino de la utilidad marginal. Marshall sintetiza oferta y demanda en el análisis de equilibrio parcial y nace la microeconomía que estudias hoy: elasticidades, excedentes, optimización.', 'El valor de un bien lo determina la utilidad de su última unidad consumida.', '["Alfred Marshall","W. S. Jevons","Carl Menger","Léon Walras"]'::jsonb, 4),
  ('c878ecc6-8f75-459c-800d-2c70bceea1d1', 'keynesiana', '1936 – 1970', 'Revolución Keynesiana', 'La Gran Depresión demuestra que los mercados pueden quedarse atascados con desempleo masivo. Keynes propone que la demanda agregada determina el producto en el corto plazo y que el Estado debe intervenir con política fiscal. Nace la macroeconomía moderna y modelos como el multiplicador-acelerador de Samuelson.', 'En el largo plazo, todos estaremos muertos: hay que actuar sobre la demanda hoy.', '["J. M. Keynes","Paul Samuelson","John Hicks"]'::jsonb, 5),
  ('ad4496d5-4a30-499f-877b-8fd3f2a4c61b', 'moderna', '1960 – 1990', 'Monetarismo y Nueva Macroeconomía Clásica', 'Friedman revive la teoría cuantitativa: la inflación es "siempre y en todo lugar un fenómeno monetario". Lucas agrega expectativas racionales y critica el uso mecánico de modelos para diseñar políticas. Los bancos centrales independientes con metas de inflación — como el BCRP — son herederos de esta corriente.', 'La política monetaria estable importa más que la discrecionalidad del gobierno.', '["Milton Friedman","Robert Lucas"]'::jsonb, 6),
  ('6d31f104-0a6a-47fe-a17c-e6e5bbc94257', 'moderna', '1990 – Hoy', 'Economía Conductual y Síntesis Contemporánea', 'Kahneman y Thaler demuestran que las personas no siempre deciden racionalmente: sesgos, heurísticas y contexto importan. La macro actual combina rigideces keynesianas con microfundamentos neoclásicos (nueva síntesis), y la economía del desarrollo usa experimentos de campo para evaluar políticas contra la pobreza.', 'Los humanos reales no son el homo economicus de los libros de texto.', '["Daniel Kahneman","Richard Thaler","Esther Duflo"]'::jsonb, 7);

insert into public.escuelas (id, slug, nombre, figuras, color, orden)
values
  ('24ac8aac-f775-43a9-9190-b9cd0bafccdb', 'clasica', 'Clásica / Liberal', 'Smith · Ricardo · Hayek', '#00C8E8', 0),
  ('0a344472-9911-4c6d-a756-8a79fab9612f', 'keynesiana', 'Keynesiana', 'Keynes · Samuelson · Krugman', '#34D399', 1),
  ('dd6ddaeb-d02b-420d-ae2a-1f40e9933c12', 'monetarista', 'Monetarista', 'Friedman · Lucas', '#F0A500', 2),
  ('1039ca57-2428-4b18-8de6-c1665f14591f', 'marxista', 'Marxista', 'Marx · Engels', '#FF4757', 3),
  ('b4c494b9-6e6a-4ef1-b0f0-cbb33ab3f99c', 'conductual', 'Conductual / Institucional', 'Kahneman · Thaler · North', '#A78BFA', 4);

insert into public.escenarios (id, slug, titulo, descripcion, orden)
values
  ('de608040-7a87-4146-a787-9310a45eb526', 'recesion', 'Recesión y desempleo', 'La economía se contrae, cierran empresas y el desempleo sube. ¿Qué hacer?', 0),
  ('92d67a74-4cdd-4281-af60-7dbaf5551cbe', 'inflacion', 'Inflación alta', 'Los precios suben mes a mes y el salario alcanza cada vez menos. ¿Cuál es la causa y la cura?', 1),
  ('5c40ba4d-4c80-4703-ba99-d1dab10775b5', 'crisis', 'Crisis financiera', 'Quiebra un banco grande, el crédito se congela y el pánico se extiende al resto del sistema. ¿Cómo responder?', 2),
  ('7ae88e65-a293-4ad0-9d7c-2e845341d9bf', 'desigualdad', 'Desigualdad creciente', 'El crecimiento no llega a todos: la brecha entre ricos y pobres se amplía año tras año. ¿Importa, y qué se hace?', 3);

insert into public.escenario_respuestas (id, escenario_id, escuela_id, diagnostico_md, receta_md, riesgo_md, frase)
values
  ('3188998c-d321-4b81-8556-2e595fc715d7', 'de608040-7a87-4146-a787-9310a45eb526', '24ac8aac-f775-43a9-9190-b9cd0bafccdb', 'La recesión es un ajuste: hubo malas inversiones o rigideces (salarios, regulaciones) que impiden que precios y salarios bajen para reequilibrar el mercado.', 'No intervenir en exceso. Flexibilizar mercados, dejar que los precios ajusten y que los recursos migren a usos más productivos. La economía se recupera sola.', 'Advierte que el estímulo estatal distorsiona precios, genera deuda y posterga el ajuste inevitable.', '"El mercado se limpia solo; la intervención solo prolonga la agonía."'),
  ('23d7e871-6173-4fb6-9a85-3072005db1d3', 'de608040-7a87-4146-a787-9310a45eb526', '0a344472-9911-4c6d-a756-8a79fab9612f', 'Hay una caída de la demanda agregada: familias y empresas dejan de gastar por pesimismo, y ese menor gasto destruye más empleo en espiral (la paradoja del ahorro).', 'Estímulo fiscal: inversión pública, transferencias y déficit temporal para reactivar la demanda. El multiplicador amplifica cada sol gastado.', 'Advierte que esperar el "ajuste natural" puede significar años de desempleo masivo y sufrimiento evitable.', '"El problema no es la oferta: es que nadie está gastando."'),
  ('bc75d49d-67a0-4fe1-9eb0-cea3181263d0', 'de608040-7a87-4146-a787-9310a45eb526', 'dd6ddaeb-d02b-420d-ae2a-1f40e9933c12', 'Casi siempre hay detrás un error de política monetaria: el banco central dejó contraer la cantidad de dinero o subió tasas en mal momento (su lectura de 1929).', 'Política monetaria expansiva y predecible: bajar tasas, dar liquidez, y mantener una regla estable de crecimiento del dinero. Evitar la discrecionalidad fiscal.', 'Advierte que el gasto fiscal llega tarde, se politiza y deja deuda; la herramienta correcta es monetaria.', '"La Gran Depresión no la causó el mercado: la causó la Fed."'),
  ('dc8311b8-e446-45a7-a4d6-cbbd003380da', 'de608040-7a87-4146-a787-9310a45eb526', '1039ca57-2428-4b18-8de6-c1665f14591f', 'Las crisis son inherentes al capitalismo: sobreproducción, caída tendencial de la tasa de ganancia y subconsumo de los trabajadores generan colapsos cíclicos.', 'Las medidas dentro del sistema solo alivian síntomas. La solución de fondo exige cambiar las relaciones de propiedad y producción.', 'Advierte que cada rescate socializa pérdidas y privatiza ganancias, preparando la siguiente crisis más grande.', '"La crisis no es una falla del sistema: es el sistema funcionando."'),
  ('a191b6f2-cc6d-4f54-ae95-1ed268d7b141', 'de608040-7a87-4146-a787-9310a45eb526', 'b4c494b9-6e6a-4ef1-b0f0-cbb33ab3f99c', 'El pánico se retroalimenta: los "espíritus animales" (miedo, pesimismo contagioso) hacen que consumidores y empresas se paralicen más allá de lo que justifican los datos.', 'Restaurar confianza con señales creíbles y actuar rápido: garantías, comunicación clara, estabilizadores automáticos bien diseñados que operen sin depender de decisiones lentas.', 'Advierte que los modelos con agentes perfectamente racionales subestiman la profundidad y duración del pánico.', '"Las expectativas no son cálculo frío: son psicología colectiva."'),
  ('fe5ba959-640a-4ea5-8df7-02c469fde231', '92d67a74-4cdd-4281-af60-7dbaf5551cbe', '24ac8aac-f775-43a9-9190-b9cd0bafccdb', 'Exceso de dinero y de gasto público persiguiendo los mismos bienes. También pueden pesar restricciones de oferta creadas por regulación.', 'Disciplina fiscal, reglas claras y liberar la oferta: menos trabas para producir e importar. Que el mercado compita los precios a la baja.', 'Advierte contra controles de precios: generan escasez, colas y mercados negros.', '"No hay inflación sin un gobierno gastando de más detrás."'),
  ('75a44118-179f-4ee7-86f5-e6624bd691d3', '92d67a74-4cdd-4281-af60-7dbaf5551cbe', '0a344472-9911-4c6d-a756-8a79fab9612f', 'Depende del tipo: si es por demanda recalentada, la economía superó su capacidad; si es por costos (petróleo, alimentos, tipo de cambio), la fuente es externa.', 'Enfriar la demanda con política fiscal/monetaria si está recalentada; si es de costos, atacar el cuello de botella específico y proteger a los más vulnerables mientras pasa.', 'Advierte que subir tasas brutalmente ante una inflación de costos solo agrega recesión al problema.', '"Primero pregunta de dónde viene la inflación antes de recetar."'),
  ('d6ed6512-c298-4a12-add1-f4d5811a49e2', '92d67a74-4cdd-4281-af60-7dbaf5551cbe', 'dd6ddaeb-d02b-420d-ae2a-1f40e9933c12', 'La inflación es siempre y en todo lugar un fenómeno monetario: demasiado dinero persiguiendo pocos bienes. El Perú de los ochenta es el ejemplo de libro.', 'Contraer el crecimiento del dinero, banco central independiente con meta de inflación explícita y creíble — exactamente el modelo que adoptó el BCRP en 2002.', 'Advierte que financiar déficits con emisión termina, tarde o temprano, en hiperinflación.', '"Controla la cantidad de dinero y controlarás la inflación."'),
  ('21f9c021-f917-4e87-ae26-c3cb8ae68aaa', '92d67a74-4cdd-4281-af60-7dbaf5551cbe', '1039ca57-2428-4b18-8de6-c1665f14591f', 'La inflación es también un conflicto distributivo: capital y trabajo pujan por su tajada del ingreso, y los precios suben cuando las empresas trasladan costos para proteger sus márgenes.', 'Atacar el poder de mercado y la especulación; acuerdos de precios e ingresos que definan quién absorbe el golpe, protegiendo el salario real.', 'Advierte que el ajuste "técnico" (subir tasas, enfriar empleo) siempre lo termina pagando el trabajador.', '"La pregunta no es cuánto suben los precios, sino quién paga el ajuste."'),
  ('c4fa19be-1033-43f0-b357-6aeb3e410a49', '92d67a74-4cdd-4281-af60-7dbaf5551cbe', 'b4c494b9-6e6a-4ef1-b0f0-cbb33ab3f99c', 'Las expectativas se desanclan: si la gente cree que los precios seguirán subiendo, remarca y exige aumentos por adelantado, y la inflación se vuelve profecía autocumplida.', 'Anclar expectativas con comunicación creíble del banco central; la credibilidad vale tanto como la tasa de interés. Evitar señales confusas del gobierno.', 'Advierte que una vez perdida la credibilidad, recuperarla cuesta años y mucha recesión.', '"La inflación también se combate en la cabeza de la gente."'),
  ('8d42ce32-d842-4eb3-b8e6-5f6de12866ee', '5c40ba4d-4c80-4703-ba99-d1dab10775b5', '24ac8aac-f775-43a9-9190-b9cd0bafccdb', 'Hubo riesgo moral: bancos que tomaron riesgos excesivos esperando ser rescatados, e incentivos distorsionados por garantías estatales y tasas artificialmente bajas.', 'Dejar quebrar a los insolventes (con protección solo al depositante pequeño). El castigo del mercado disciplina el riesgo futuro.', 'Advierte que cada rescate siembra la siguiente burbuja: "ganancias privadas, pérdidas públicas".', '"El capitalismo sin quiebra es como la religión sin infierno."'),
  ('9906706c-bbc5-4dbf-84f7-433042190c29', '5c40ba4d-4c80-4703-ba99-d1dab10775b5', '0a344472-9911-4c6d-a756-8a79fab9612f', 'El pánico financiero es contagioso y autocumplido: bancos sanos pueden caer por corridas. Si el crédito se congela, la crisis financiera se vuelve crisis real (empleo, producción).', 'Intervención rápida y masiva: prestamista de última instancia, garantías de depósitos, recapitalización, y estímulo fiscal para sostener la demanda mientras el sistema sana.', 'Advierte que la inacción de 1929-1933 convirtió un crash bursátil en una década de depresión.', '"Primero apaga el incendio; después discute quién lo causó."'),
  ('64f87141-bc0b-4c91-af1f-3f4c2ce11195', '5c40ba4d-4c80-4703-ba99-d1dab10775b5', 'dd6ddaeb-d02b-420d-ae2a-1f40e9933c12', 'El peligro central es la contracción de la masa monetaria: cuando los bancos caen, el dinero se destruye y arrastra a toda la economía (la lección de Friedman sobre 1929).', 'El banco central debe inundar de liquidez el sistema sin dudar, bajar tasas y evitar a toda costa el colapso monetario. Los rescates fiscales son secundarios.', 'Advierte contra confundir crisis de liquidez (rescatable) con insolvencia (que debe purgarse).', '"Que quiebre un banco es tolerable; que colapse el dinero, no."'),
  ('c56aa5eb-7416-4017-bbb2-86e1884d9879', '5c40ba4d-4c80-4703-ba99-d1dab10775b5', '1039ca57-2428-4b18-8de6-c1665f14591f', 'La financiarización es la fase superior del problema: el capital, al no encontrar rentabilidad suficiente en la producción, se refugia en la especulación hasta que la burbuja estalla.', 'Control público del sistema financiero: la banca como servicio público, no como casino. Regular o socializar el crédito.', 'Advierte que rescatar bancos con dinero público mientras se ajusta el gasto social revela para quién funciona el Estado.', '"Socializan las pérdidas con la misma velocidad con que privatizaron las ganancias."'),
  ('d2048e9b-9a2b-45f6-8f35-8d745afd4f1c', '5c40ba4d-4c80-4703-ba99-d1dab10775b5', 'b4c494b9-6e6a-4ef1-b0f0-cbb33ab3f99c', 'Manías, pánicos y manada: la burbuja se infló porque todos veían a todos ganar (exuberancia irracional) y estalla cuando el miedo se contagia más rápido que los fundamentos.', 'Regulación preventiva que asuma la irracionalidad: límites al apalancamiento, "frenos" automáticos, tests de estrés, y diseño de incentivos que penalicen el riesgo excesivo antes del estallido.', 'Advierte que suponer mercados financieros eficientes es el error que incuba cada crisis.', '"Los mercados pueden ser irracionales más tiempo del que tú puedes ser solvente."'),
  ('04bedeac-1e6b-468a-a102-8a2e74844f3e', '7ae88e65-a293-4ad0-9d7c-2e845341d9bf', '24ac8aac-f775-43a9-9190-b9cd0bafccdb', 'Cierta desigualdad es natural y hasta necesaria: refleja diferencias de productividad, esfuerzo y riesgo, y los incentivos que mueven la innovación.', 'Igualdad de oportunidades, no de resultados: educación, estado de derecho y mercados abiertos. El crecimiento es la mejor política social (la marea levanta todos los botes).', 'Advierte que la redistribución excesiva mata incentivos, ahuyenta inversión y empobrece a todos.', '"Preocúpate por el tamaño de la torta antes que por las tajadas."'),
  ('482de4a6-40e2-448f-a5f1-63ddf909440a', '7ae88e65-a293-4ad0-9d7c-2e845341d9bf', '0a344472-9911-4c6d-a756-8a79fab9612f', 'La desigualdad extrema es también un problema macroeconómico: los ricos ahorran proporcionalmente más, así que concentrar el ingreso debilita el consumo y la demanda agregada.', 'Impuestos progresivos, inversión pública en educación y salud, y protección social. Redistribuir también es estabilizar la economía.', 'Advierte que la desigualdad extrema erosiona la cohesión social y la propia estabilidad del sistema.', '"Una economía donde pocos pueden comprar es una economía frágil."'),
  ('1cac6857-0860-45c0-84a3-bb2373f18b32', '7ae88e65-a293-4ad0-9d7c-2e845341d9bf', 'dd6ddaeb-d02b-420d-ae2a-1f40e9933c12', 'Ojo con el diagnóstico: parte de la desigualdad medida refleja etapas de vida y movilidad. Y la inflación —el impuesto más regresivo— golpea más al pobre que a nadie.', 'Estabilidad de precios ante todo, y en lo social, instrumentos de mercado: impuesto negativo a la renta (transferencias directas) o vouchers educativos en vez de burocracias.', 'Advierte que los programas estatales mal diseñados crean dependencia y capturan renta sin reducir pobreza.', '"Si quieres ayudar al pobre, dale dinero, no ministerios."'),
  ('034aa146-d1ad-4abd-8d8a-598c526c3738', '7ae88e65-a293-4ad0-9d7c-2e845341d9bf', '1039ca57-2428-4b18-8de6-c1665f14591f', 'La desigualdad no es una falla: es el resultado lógico de un sistema donde una clase posee los medios de producción y otra solo su fuerza de trabajo. La plusvalía se acumula arriba.', 'Cambiar la estructura de propiedad: fortalecer al trabajo organizado, socializar sectores estratégicos y desmercantilizar derechos básicos (salud, educación, vivienda).', 'Advierte que sin tocar la propiedad, toda redistribución es temporal y reversible.', '"No es que el sistema esté fallando en repartir: reparte exactamente como fue diseñado."'),
  ('0d33fb8a-7150-4eba-9202-1166ebf2b540', '7ae88e65-a293-4ad0-9d7c-2e845341d9bf', 'b4c494b9-6e6a-4ef1-b0f0-cbb33ab3f99c', 'La pobreza también atrapa psicológicamente: la escasez consume capacidad mental, y las instituciones extractivas perpetúan las reglas de juego que bloquean la movilidad.', 'Instituciones inclusivas y políticas basadas en evidencia experimental (RCTs al estilo Duflo): transferencias condicionadas, nudges de ahorro, y reducir las barreras cognitivas y burocráticas al progreso.', 'Advierte contra las soluciones de pizarra que ignoran cómo decide la gente real en contextos de escasez.', '"Antes de juzgar las decisiones del pobre, entiende el contexto en que decide."');

insert into public.categorias_recursos (id, slug, nombre, icono, orden)
values
  ('aaaf2784-0430-429b-b2ca-7182a5133405', 'datos-oficiales-del-peru', 'Datos Oficiales del Perú', 'database', 0),
  ('a2f284e4-dafc-468d-bccc-e1fc705f763d', 'encuestas-para-investigacion', 'Encuestas para Investigación', 'clipboard-list', 1),
  ('c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'libros-y-textos-recomendados', 'Libros y Textos Recomendados', 'book-open', 2),
  ('a6cb47be-9026-4a38-9a71-dd3356316472', 'cursos-y-plataformas', 'Cursos y Plataformas', 'graduation-cap', 3),
  ('2e37c200-14d3-4638-9edd-18bee69425bc', 'herramientas-de-investigacion', 'Herramientas de Investigación', 'wrench', 4),
  ('d0dc05c5-ea82-4410-8fba-d9e1548e3445', 'investigacion-y-trabajos-academicos', 'Investigación y Trabajos Académicos', 'file-text', 5);

insert into public.recursos (id, categoria_id, titulo, tag, descripcion, highlight_label, highlight_value, url_externa, icono, orden)
values
  ('5a5e73b8-2121-425a-bf82-e68100d38ab9', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'INEI', 'Estadísticas', 'Instituto Nacional de Estadística e Informática. Encuestas ENAHO, IPC, PBI, censos económicos y microdatos para investigación.', 'Indicadores disponibles', '+150 series', 'https://www.inei.gob.pe', 'database', 0),
  ('341a5a5a-2e9c-48fe-9fc1-6b06a09f08f6', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'BCRP', 'Monetario', 'Banco Central de Reserva del Perú. Reporte de inflación, tipo de cambio, tasas de interés, series temporales del PBI y más.', 'API disponible', 'Sí ✓', 'https://www.bcrp.gob.pe', 'database', 1),
  ('1cbf532d-4ade-4bc0-8296-daa89026a96b', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'BCRPData', 'Series estadísticas', 'Más de 10 mil series del BCRP: tipo de cambio, inflación, PBI, canon, crédito. Descargables en Excel y con API gratuita. La fuente número uno para tus trabajos empíricos.', null, null, 'https://estadisticas.bcrp.gob.pe', 'database', 2),
  ('abc953d2-9a20-4ba1-82b5-942a8018e7f0', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'MEF', 'Fiscal', 'Ministerio de Economía y Finanzas. Marco Macroeconómico Multianual, Presupuesto, Databook y datos fiscales.', 'Documentos', 'Informes anuales', 'https://www.mef.gob.pe', 'database', 3),
  ('b48abb78-c77f-4cd3-b09c-018d91e5bb5e', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'SBS', 'Financiero', 'Superintendencia de Banca, Seguros y AFP. Estadísticas del sistema financiero, mercado de valores y aseguradoras.', null, null, 'https://www.sbs.gob.pe', 'database', 4),
  ('e541ac0e-7f5d-4389-af09-bac668ae30ec', 'aaaf2784-0430-429b-b2ca-7182a5133405', 'Sunat', 'Tributario', 'Superintendencia Nacional de Aduanas y de Administración Tributaria. Datos de comercio exterior e impuestos.', null, null, 'https://www.sunat.gob.pe', 'database', 5),
  ('fd5ae558-4b89-4909-b77b-c1ef7b307c68', 'a2f284e4-dafc-468d-bccc-e1fc705f763d', 'ENAHO', 'Hogares', 'Encuesta Nacional de Hogares. Mide pobreza, empleo, ingresos, gasto y condiciones de vida. Datos desde 1994.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 0),
  ('5614f0a5-5c72-4bc1-89bc-ba446f92e0d3', 'a2f284e4-dafc-468d-bccc-e1fc705f763d', 'ENADEF', 'Demografía', 'Encuesta Nacional de Demografía y Familia. Fecundidad, planificación familiar, salud reproductiva.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 1),
  ('c6da074d-9fa9-4216-a621-3526571f6d8e', 'a2f284e4-dafc-468d-bccc-e1fc705f763d', 'Encuesta Industrial', 'Empresas', 'Encuesta Industrial Mensual. Producción industrial, capacidad instalada, empleo manufacturero.', null, null, 'https://www.inei.gob.pe', 'clipboard-list', 2),
  ('3914f1d6-d742-4ba6-af9d-8174ed39c268', 'a2f284e4-dafc-468d-bccc-e1fc705f763d', 'ENPOVE', 'Pobreza', 'Encuesta de Pobreza y Vulnerabilidad. Pobreza monetaria y no monetaria, acceso a servicios.', null, null, 'https://iinei.inei.gob.pe/microdatos', 'clipboard-list', 3),
  ('3739c45a-ebf1-4914-a89b-50b4866dd7f8', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'La Economía — CORE Econ (Gratis)', 'Introductorio', 'Texto universitario completo, gratuito y legal, con versión en español. Enseña economía con datos reales, desigualdad, medio ambiente e historia. Usado en cientos de universidades.', null, null, 'https://www.core-econ.org/the-economy/', 'book-open', 0),
  ('dff9d11e-3a60-4a6d-98f4-63ec0061a4e5', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'La Riqueza de las Naciones (Gratis)', 'Clásico', 'Adam Smith. La obra fundacional de la economía moderna. Libre mercado, división del trabajo y mano invisible. Disponible gratis por ser obra de dominio público.', null, null, 'https://www.filosofia.org/cla/ads/ric00.htm', 'book-open', 1),
  ('5f38be9f-e26f-4aa9-aa04-c7ea464a117e', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'OpenStax - Economía (Gratis)', 'Gratuito', 'Texto universitario gratuito en español. Cubre principios de micro y macroeconomía. Incluye ejercicios y casos.', null, null, 'https://openstax.org/details/books/economia-principios-1edicion', 'book-open', 2),
  ('5544cbd7-4ac7-4f89-b153-d2c1674ec384', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'Principios de Microeconomía', 'Intermedio', 'Mankiw. Análisis de oferta y demanda, mercados, consumidores, productores y fallos de mercado.', null, null, 'https://openstax.org/details/books/principios-de-microeconomia-4edicion', 'book-open', 3),
  ('f4ac6b80-2c2f-42c3-8f35-11c75b94b405', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'Principios de Macroeconomía', 'Intermedio', 'Mankiw. PIB, inflación, desempleo, política fiscal y monetaria. Texto completo y actualizado.', null, null, 'https://openstax.org/details/books/principios-de-macroeconomia-4edicion', 'book-open', 4),
  ('1ebe8620-8a8b-4d8c-88d7-c7851b716a0b', 'c304a930-fe51-4bce-a4c4-ac33b20fa2ca', 'Introduction to Econometrics with R (Gratis)', 'Avanzado', 'Libro online gratuito: regresión, MCO, inferencia y series de tiempo con código en R listo para replicar. Complemento del clásico de Wooldridge de tu biblioteca universitaria.', null, null, 'https://www.econometrics-with-r.org', 'book-open', 5),
  ('c93c189a-795f-4eae-9245-6e24941a8875', 'a6cb47be-9026-4a38-9a71-dd3356316472', 'Khan Academy', 'Gratuito', 'Cursos completos de micro y macroeconomía. Ejercicios interactivos y videos explicativos.', null, null, 'https://www.khanacademy.org/economics-finance-domain', 'graduation-cap', 0),
  ('bc0efbde-6c17-4ecf-b842-d5a7f67d1252', 'a6cb47be-9026-4a38-9a71-dd3356316472', 'Coursera', 'Certificado', 'Cursos de universidades como Yale, Chicago, IMF. Certificados verificables.', null, null, 'https://www.coursera.org/browse/business/economics', 'graduation-cap', 1),
  ('d6379629-e818-4ee3-8dc6-ddf50c295b33', 'a6cb47be-9026-4a38-9a71-dd3356316472', 'edX', 'Universitario', 'Cursos de MIT, Harvard y otras universidades. Economía básica y avanzada.', null, null, 'https://www.edx.org/learn/economics', 'graduation-cap', 2),
  ('5b484706-e52f-489f-ba6a-9f40b54a7049', 'a6cb47be-9026-4a38-9a71-dd3356316472', 'MIT OpenCourseWare', 'Gratuito', 'Material completo del MIT. Lecturas, tareas, exámenes y videos.', null, null, 'https://ocw.mit.edu/courses/economics/', 'graduation-cap', 3),
  ('c022113a-f87e-47e1-bbe9-eb4a7a1d06e2', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Calculadoras', 'De este sitio', 'Interés compuesto, VAN, TIR, prueba Z, prueba t de Student y ANOVA de una vía, con interpretación automática.', null, null, '/calculadoras', 'wrench', 0),
  ('09cacb66-bf6d-4ae2-99f5-64dc26952e88', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Simulador Oferta-Demanda', 'De este sitio', 'Equilibrio de mercado, excedentes, impuestos y pérdida de peso muerto en vivo, más una calculadora de elasticidad.', null, null, '/simulador-oferta-demanda', 'wrench', 1),
  ('bf633657-2c0b-4536-a9e8-2efb046fb760', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Stata', 'Estadístico', 'Estándar en investigación económica. Regresión, paneles, series de tiempo, econometría.', null, null, 'https://www.stata.com', 'wrench', 2),
  ('75cb4afe-a11d-4ce1-bc1b-d71708013d4a', '2e37c200-14d3-4638-9edd-18bee69425bc', 'R / RStudio', 'Gratuito', 'Lenguaje de programación estadística. Paquetes: econometrics, plm, AER.', null, null, 'https://posit.co/download/rstudio-desktop/', 'wrench', 3),
  ('0877714d-a461-4fd3-8bdb-962ac63a6ac1', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Python', 'Gratuito', 'Con pandas, numpy, statsmodels, linearmodels. Ideal para big data y machine learning.', null, null, 'https://www.python.org', 'wrench', 4),
  ('4a1a87db-5455-4570-b946-25f394c553c5', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Gretl (Gratis)', 'Econometría', 'Software libre de econometría: MCO, series de tiempo, panel. Interfaz gráfica sencilla, ideal para cursos sin licencia de Stata.', null, null, 'https://gretl.sourceforge.net', 'wrench', 5),
  ('aa3a2974-0789-4c1e-8567-0237deacd6a3', '2e37c200-14d3-4638-9edd-18bee69425bc', 'JASP (Gratis)', 'Estadística', 'Estadística con interfaz amigable estilo SPSS: pruebas de hipótesis, ANOVA, regresión. Perfecto para validar tus resultados de Statgraphics o Excel.', null, null, 'https://jasp-stats.org', 'wrench', 6),
  ('bac1cd36-44e2-4a71-a89d-997b1817abee', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Google Scholar', 'Académico', 'Buscador de papers académicos. Acceso a artículos, tesis y libros de investigación.', null, null, 'https://scholar.google.com', 'wrench', 7),
  ('d8f43e51-2c95-43d3-99ac-2c5bdd7c98ee', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Banco Mundial', 'Datos Globales', 'Indicadores de 200+ países. PIB, inflación, pobreza, educación, salud, comercio.', null, null, 'https://data.worldbank.org', 'wrench', 8),
  ('2400e6e3-0504-4782-b58b-0c2fee1712d4', '2e37c200-14d3-4638-9edd-18bee69425bc', 'FMI', 'Internacional', 'Fondo Monetario Internacional. World Economic Outlook, datos financieros, proyecciones.', null, null, 'https://www.imf.org/en/Data', 'wrench', 9),
  ('284e3432-f65c-40dd-b3ee-5f68f552144a', '2e37c200-14d3-4638-9edd-18bee69425bc', 'FRED — St. Louis Fed', 'Datos globales', 'Cientos de miles de series económicas de EE.UU. y el mundo, con gráficos exportables. El estándar para comparar indicadores entre países.', null, null, 'https://fred.stlouisfed.org', 'wrench', 10),
  ('f9d7e624-620a-4040-a3e9-05abeb740d28', '2e37c200-14d3-4638-9edd-18bee69425bc', 'Our World in Data', 'Visualización', 'Datos y gráficos de largo plazo sobre pobreza, crecimiento, salud y medio ambiente. Excelente para dar contexto en tus papers.', null, null, 'https://ourworldindata.org', 'wrench', 11),
  ('a372356f-aa3d-47ed-a1e9-f6353c1fbc06', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'Zotero (Gratis)', 'Citas', 'Gestor de referencias: guarda fuentes con un clic y genera bibliografías en APA automáticamente en Word. Indispensable para trabajos grupales.', null, null, 'https://www.zotero.org', 'file-text', 0),
  ('36a6f8bf-dfa8-47d2-b1da-24911f030b09', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'Guía Normas APA 7', 'Formato', 'Referencia rápida en español del formato APA: citas, referencias, tablas y figuras. Lo que todo profesor va a revisar primero.', null, null, 'https://normas-apa.org', 'file-text', 1),
  ('eaff4e4f-c20d-4682-9328-93262ea7723d', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'Connected Papers', 'Literatura', 'Ingresa un paper y genera un grafo visual de la literatura relacionada. Ideal para armar el estado del arte de tu investigación.', null, null, 'https://www.connectedpapers.com', 'file-text', 2),
  ('d4326b5c-16c5-444a-82e7-01bb6bbfe179', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'IPE — Instituto Peruano de Economía', 'Perú', 'Análisis y datos de la economía peruana y sus regiones, incluido el índice de competitividad regional. Fuente citable y actualizada.', null, null, 'https://www.ipe.org.pe', 'file-text', 3),
  ('c73d8601-bb88-4ebb-80c0-ed30709f2e51', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'GRADE', 'Perú', 'Grupo de Análisis para el Desarrollo: investigación académica sobre pobreza, educación, empleo y recursos naturales en el Perú. Publicaciones descargables.', null, null, 'https://www.grade.org.pe', 'file-text', 4),
  ('7d7ae86b-9665-40af-a337-13c86881f1f9', 'd0dc05c5-ea82-4410-8fba-d9e1548e3445', 'Revista Economía — PUCP', 'Académico', 'Revista académica peruana de acceso abierto con artículos arbitrados de teoría y economía aplicada. Buen modelo para tus propios papers.', null, null, 'https://revistas.pucp.edu.pe/index.php/economia', 'file-text', 5);

insert into public.indicadores (id, simbolo, etiqueta, valor, cambio, direccion, fuente, visible_en_ticker, visible_en_dashboard, orden)
values
  ('f0c57f12-a9fc-4660-8770-1ea4c417f05a', 'PEN/USD', 'Tipo de Cambio', 'S/ 3.402', '+0.08%', 'up', 'manual', true, true, 0),
  ('ec5375b4-d7a0-47ea-bbdb-aca9d9c8119a', 'BCRP-TASA-REF', 'Tasa de Interés de Referencia', '5.25%', 'Sin cambio', 'neutral', 'manual', true, true, 1),
  ('1a0b0d84-10bc-42fc-98ff-5b93bd3bf205', 'IPC-INFLACION', 'Inflación (IPC)', '2.4%', '▼ -0.1pp', 'down', 'manual', true, true, 2),
  ('fb3c7c2e-a5c5-4674-b1a8-b03a197eba3d', 'PBI-PERU', 'PBI Perú', '+3.9%', '▲ +2.3pp', 'up', 'manual', true, true, 3),
  ('f5eccd52-3f75-4971-afa0-ef30f1edf932', 'DESEMPLEO-LIMA', 'Desempleo (Lima)', '6.8%', '▼ -0.3pp', 'down', 'manual', true, true, 4),
  ('1b104fba-4978-4dbc-968c-fe21eb1c4d2c', 'RIESGO-PAIS', 'Riesgo País (EMBI)', '168 pb', '▼ -4 pb', 'down', 'manual', true, true, 5);

insert into public.config (id, key, value, scope, description)
values
  ('978ad272-4324-4b95-8ef8-51e099f1fe3d', 'dashboard.pbi_trimestral', '{"labels":["Q1","Q2","Q3","Q4","Q1","Q2","Q3","Q4"],"data":[2.5,2.8,3,3.2,2.9,3.1,3,3.1]}'::jsonb, 'dashboard', 'Crecimiento del PIB, últimos 8 trimestres (%)'),
  ('0d0f3a27-b248-4eca-b399-f23bcaedf6e3', 'dashboard.ipc_mensual', '{"labels":["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],"data":[0.3,0.2,0.4,0.3,0.2,0.3,0.2,0.3,0.4,0.3,0.2,0.3]}'::jsonb, 'dashboard', 'Inflación mensual IPC, últimos 12 meses (%)'),
  ('e97176fe-72ad-4c10-82b5-937380f3a91f', 'dashboard.historico', '[{"indicador":"PIB Trimestral","valor":"3.1%","periodo":"Q1 2026","variacion":"+0.3%"},{"indicador":"IPC Mensual","valor":"0.3%","periodo":"Jun 2026","variacion":"-0.1%"},{"indicador":"Tasa Referencial","valor":"4.75%","periodo":"Jun 2026","variacion":"-0.25%"},{"indicador":"Empleo Formal","valor":"73.8%","periodo":"Q1 2026","variacion":"+1.5%"},{"indicador":"Pobreza","valor":"25.8%","periodo":"2025","variacion":"-1.7%"}]'::jsonb, 'dashboard', 'Tabla de indicadores históricos del panel de datos');
