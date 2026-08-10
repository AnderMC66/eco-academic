/**
 * Departamentos del Perú (estándar nacional de Ubigeo) con indicadores
 * referenciales de población, aporte al PBI y actividad principal.
 *
 * Vive como módulo TypeScript, no como fetch a /data/*.json: son datos
 * estáticos que no cambian entre despliegues, así se prerenderizan con la
 * página (SEO + sin estado de carga) en vez de pedirse desde el navegador.
 */
export interface Departamento {
  id: string;
  name: string;
  population: number;
  gdp_share: number;
  main_activity: string;
}

export const DEPARTAMENTOS: Departamento[] = [
  { id: "01", name: "AMAZONAS", population: 426806, gdp_share: 0.6, main_activity: "Agricultura" },
  { id: "02", name: "ANCASH", population: 1180638, gdp_share: 3.5, main_activity: "Minería" },
  { id: "03", name: "APURÍMAC", population: 430736, gdp_share: 1.1, main_activity: "Minería" },
  { id: "04", name: "AREQUIPA", population: 1497438, gdp_share: 5.8, main_activity: "Manufactura y Minería" },
  { id: "05", name: "AYACUCHO", population: 668213, gdp_share: 1.0, main_activity: "Comercio" },
  { id: "06", name: "CAJAMARCA", population: 1453711, gdp_share: 2.2, main_activity: "Agricultura" },
  { id: "07", name: "CALLAO", population: 1129854, gdp_share: 3.8, main_activity: "Transporte y Logística" },
  { id: "08", name: "CUSCO", population: 1358983, gdp_share: 3.1, main_activity: "Turismo y Minería" },
  { id: "09", name: "HUANCAVELICA", population: 365317, gdp_share: 0.5, main_activity: "Agricultura" },
  { id: "10", name: "HUÁNUCO", population: 760267, gdp_share: 1.0, main_activity: "Agricultura" },
  { id: "11", name: "ICA", population: 975182, gdp_share: 3.3, main_activity: "Agroexportación" },
  { id: "12", name: "JUNÍN", population: 1361467, gdp_share: 2.8, main_activity: "Agricultura y Minería" },
  { id: "13", name: "LA LIBERTAD", population: 2016771, gdp_share: 4.5, main_activity: "Agroindustria" },
  { id: "14", name: "LAMBAYEQUE", population: 1310785, gdp_share: 2.5, main_activity: "Comercio" },
  { id: "15", name: "LIMA", population: 11311029, gdp_share: 44.6, main_activity: "Servicios y Manufactura" },
  { id: "16", name: "LORETO", population: 1027559, gdp_share: 1.6, main_activity: "Extracción de crudo" },
  { id: "17", name: "MADRE DE DIOS", population: 173811, gdp_share: 0.4, main_activity: "Minería" },
  { id: "18", name: "MOQUEGUA", population: 192740, gdp_share: 1.8, main_activity: "Minería" },
  { id: "19", name: "PASCO", population: 271904, gdp_share: 0.8, main_activity: "Minería" },
  { id: "20", name: "PIURA", population: 2047954, gdp_share: 4.1, main_activity: "Pesca y Petróleo" },
  { id: "21", name: "PUNO", population: 1226663, gdp_share: 2.0, main_activity: "Comercio y Minería" },
  { id: "22", name: "SAN MARTÍN", population: 899648, gdp_share: 1.1, main_activity: "Agricultura" },
  { id: "23", name: "TACNA", population: 370974, gdp_share: 0.8, main_activity: "Comercio" },
  { id: "24", name: "TUMBES", population: 251521, gdp_share: 0.5, main_activity: "Pesca" },
  { id: "25", name: "UCAYALI", population: 589110, gdp_share: 0.9, main_activity: "Extracción forestal" },
];
