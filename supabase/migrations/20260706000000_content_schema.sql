-- ============================================================
-- EconoAcadémica — Migración schema de contenido
-- Tablas: profiles, materias, temas, economistas, casos_peru,
--         pensamiento_eventos, escuelas, escenarios,
--         escenario_respuestas, categorias_recursos, recursos,
--         indicadores, config
-- ============================================================

-- ------------------------------------------------------------
-- Helper: trigger para mantener updated_at
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- profiles  (extiende auth.users con datos de la app)
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  nombre      text,
  email       text unique not null,
  rol         text not null default 'lector'
              check (rol in ('lector', 'editor', 'admin')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Crea el profile automáticamente al registrarse un usuario en auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, nombre)
  values (new.id, new.email, new.raw_user_meta_data ->> 'nombre')
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- materias  +  temas
-- ------------------------------------------------------------
create table if not exists public.materias (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  nombre       text not null,
  descripcion  text not null,
  icono        text not null,
  color        text not null,
  orden        integer not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create trigger trg_materias_updated_at
  before update on public.materias
  for each row execute function public.set_updated_at();

create table if not exists public.temas (
  id                uuid primary key default gen_random_uuid(),
  materia_id        uuid not null references public.materias (id) on delete cascade,
  slug              text not null,
  titulo            text not null,
  body_md           text not null,
  tiene_herramienta boolean not null default false,
  herramienta_ref   text,
  orden             integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (materia_id, slug)
);

create index if not exists idx_temas_materia on public.temas (materia_id, orden);

create trigger trg_temas_updated_at
  before update on public.temas
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- economistas
-- ------------------------------------------------------------
create table if not exists public.economistas (
  id                  uuid primary key default gen_random_uuid(),
  slug                text unique not null,
  nombre              text not null,
  anio_nacimiento     integer,
  anio_fallecimiento  integer,
  pais                text,
  escuela             text not null
                      check (escuela in
                        ('preclasica','clasica','marxista','neoclasica',
                         'keynesiana','monetarista','conductual','moderna')),
  foto_url            text,
  cita                text,
  cita_autor          text,
  biografia_md        text not null,
  aportes             text[] not null default '{}',
  obras               text[] not null default '{}',
  orden               integer not null default 0,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists idx_economistas_escuela on public.economistas (escuela);

create trigger trg_economistas_updated_at
  before update on public.economistas
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- casos_peru  (Economía Peruana: casos aplicados)
-- ------------------------------------------------------------
create table if not exists public.casos_peru (
  id                 uuid primary key default gen_random_uuid(),
  slug               text unique not null,
  icono              text not null,
  eyebrow            text not null,
  titulo             text not null,
  cuerpo_md          text not null,
  concepto_aplicado  text not null,
  pregunta           text not null,
  orden              integer not null default 0,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create trigger trg_casos_peru_updated_at
  before update on public.casos_peru
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- pensamiento_eventos  (línea de tiempo del pensamiento económico)
-- ------------------------------------------------------------
create table if not exists public.pensamiento_eventos (
  id         uuid primary key default gen_random_uuid(),
  escuela    text not null
             check (escuela in
               ('preclasica','clasica','marxista','neoclasica',
                'keynesiana','monetarista','conductual','moderna')),
  periodo    text not null,
  titulo     text not null,
  cuerpo_md  text not null,
  cita       text,
  figuras    jsonb not null default '[]',
  orden      integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_pensamiento_eventos_escuela on public.pensamiento_eventos (escuela);

create trigger trg_pensamiento_eventos_updated_at
  before update on public.pensamiento_eventos
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- escuelas  +  escenarios  +  escenario_respuestas  (comparador)
-- ------------------------------------------------------------
create table if not exists public.escuelas (
  id      uuid primary key default gen_random_uuid(),
  slug    text unique not null,
  nombre  text not null,
  figuras text not null,
  color   text not null,
  orden   integer not null default 0
);

create table if not exists public.escenarios (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  titulo      text not null,
  descripcion text not null,
  orden       integer not null default 0
);

create table if not exists public.escenario_respuestas (
  id              uuid primary key default gen_random_uuid(),
  escenario_id    uuid not null references public.escenarios (id) on delete cascade,
  escuela_id      uuid not null references public.escuelas (id) on delete cascade,
  diagnostico_md  text not null,
  receta_md       text not null,
  riesgo_md       text not null,
  frase           text not null,
  unique (escenario_id, escuela_id)
);

create index if not exists idx_escenario_respuestas_escenario on public.escenario_respuestas (escenario_id);
create index if not exists idx_escenario_respuestas_escuela on public.escenario_respuestas (escuela_id);

-- ------------------------------------------------------------
-- categorias_recursos  +  recursos
-- ------------------------------------------------------------
create table if not exists public.categorias_recursos (
  id     uuid primary key default gen_random_uuid(),
  slug   text unique not null,
  nombre text not null,
  icono  text not null,
  orden  integer not null default 0
);

create table if not exists public.recursos (
  id                uuid primary key default gen_random_uuid(),
  categoria_id      uuid not null references public.categorias_recursos (id) on delete cascade,
  titulo            text not null,
  tag               text not null,
  descripcion       text not null,
  highlight_label   text,
  highlight_value   text,
  url_externa       text not null,
  icono             text not null,
  orden             integer not null default 0,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists idx_recursos_categoria on public.recursos (categoria_id, orden);

create trigger trg_recursos_updated_at
  before update on public.recursos
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- indicadores  (fuente única de verdad del ticker / dashboard)
-- ------------------------------------------------------------
create table if not exists public.indicadores (
  id                     uuid primary key default gen_random_uuid(),
  simbolo                text unique not null,
  etiqueta               text not null,
  valor                  text not null,
  cambio                 text not null,
  direccion              text not null default 'neutral'
                         check (direccion in ('up','down','neutral')),
  fuente                 text not null default 'manual'
                         check (fuente in ('manual','api')),
  visible_en_ticker      boolean not null default true,
  visible_en_dashboard   boolean not null default true,
  orden                  integer not null default 0,
  updated_at             timestamptz not null default now()
);

create trigger trg_indicadores_updated_at
  before update on public.indicadores
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- config  (key/value genérico: series no tabulares del dashboard)
-- ------------------------------------------------------------
create table if not exists public.config (
  id          uuid primary key default gen_random_uuid(),
  key         text unique not null,
  value       jsonb not null,
  scope       text not null default 'global',
  description text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger trg_config_updated_at
  before update on public.config
  for each row execute function public.set_updated_at();

-- ============================================================
-- RLS (Row Level Security)
-- NOTA: los repositorios (src/infrastructure/persistence/) usan
-- la service-role key server-side, que SIEMPRE salta RLS. Estas
-- políticas solo protegen accesos futuros vía clave anon/cliente
-- (p.ej. un cliente browser directo); la autorización real (rol)
-- se valida en cada API route con `GetCurrentUser()`. No asumas
-- que endurecer esto añade seguridad a los endpoints actuales.
-- ============================================================
alter table public.profiles              enable row level security;
alter table public.materias              enable row level security;
alter table public.temas                 enable row level security;
alter table public.economistas           enable row level security;
alter table public.casos_peru            enable row level security;
alter table public.pensamiento_eventos   enable row level security;
alter table public.escuelas              enable row level security;
alter table public.escenarios            enable row level security;
alter table public.escenario_respuestas  enable row level security;
alter table public.categorias_recursos   enable row level security;
alter table public.recursos              enable row level security;
alter table public.indicadores           enable row level security;
alter table public.config                enable row level security;

-- profiles: lectura pública, escritura del propio usuario (cuando haya sesión)
create policy "profiles_select_all" on public.profiles for select using (true);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Contenido: lectura pública; escritura permisiva en MVP (autorización real en API routes)
create policy "materias_select_all"             on public.materias             for select using (true);
create policy "materias_write_mvp"               on public.materias             for all using (true) with check (true);

create policy "temas_select_all"                 on public.temas                for select using (true);
create policy "temas_write_mvp"                   on public.temas                for all using (true) with check (true);

create policy "economistas_select_all"           on public.economistas          for select using (true);
create policy "economistas_write_mvp"             on public.economistas          for all using (true) with check (true);

create policy "casos_peru_select_all"            on public.casos_peru           for select using (true);
create policy "casos_peru_write_mvp"              on public.casos_peru           for all using (true) with check (true);

create policy "pensamiento_eventos_select_all"    on public.pensamiento_eventos  for select using (true);
create policy "pensamiento_eventos_write_mvp"      on public.pensamiento_eventos  for all using (true) with check (true);

create policy "escuelas_select_all"              on public.escuelas             for select using (true);
create policy "escuelas_write_mvp"                 on public.escuelas             for all using (true) with check (true);

create policy "escenarios_select_all"            on public.escenarios           for select using (true);
create policy "escenarios_write_mvp"               on public.escenarios           for all using (true) with check (true);

create policy "escenario_respuestas_select_all"   on public.escenario_respuestas for select using (true);
create policy "escenario_respuestas_write_mvp"      on public.escenario_respuestas for all using (true) with check (true);

create policy "categorias_recursos_select_all"    on public.categorias_recursos  for select using (true);
create policy "categorias_recursos_write_mvp"       on public.categorias_recursos  for all using (true) with check (true);

create policy "recursos_select_all"              on public.recursos             for select using (true);
create policy "recursos_write_mvp"                 on public.recursos             for all using (true) with check (true);

create policy "indicadores_select_all"           on public.indicadores          for select using (true);
create policy "indicadores_write_mvp"              on public.indicadores          for all using (true) with check (true);

create policy "config_select_all"                on public.config               for select using (true);
create policy "config_write_mvp"                   on public.config               for all using (true) with check (true);
