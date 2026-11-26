-- ============================================================
-- EconoAcadémica — Endurecimiento de RLS
--
-- CONTEXTO DEL FALLO QUE ARREGLA ESTA MIGRACIÓN
-- ---------------------------------------------
-- La migración inicial creó, para cada tabla de contenido, una política
--
--     create policy "<tabla>_write_mvp" on <tabla>
--       for all using (true) with check (true);
--
-- con el razonamiento de que "la autorización real se valida en las API
-- routes". Ese razonamiento es incorrecto: una política sin cláusula `to`
-- aplica al rol `public`, que incluye a `anon`, y la clave publicable
-- (NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) viaja en el bundle del navegador.
-- Cualquiera podía por tanto escribir directamente contra PostgREST
--
--     POST https://<ref>.supabase.co/rest/v1/materias
--
-- saltándose por completo los checks de rol de /api. Verificado en la base
-- de producción: el INSERT devolvía 23502 (violación de NOT NULL), no un
-- rechazo de RLS — es decir, el permiso de escritura existía.
--
-- Con `temas.materia_id ... on delete cascade`, un DELETE anónimo sobre
-- `materias` arrastraba además todos los temas asociados.
--
-- SOLUCIÓN: se eliminan las políticas de escritura. No se sustituyen por
-- políticas `to service_role` porque `service_role` tiene BYPASSRLS: los
-- repositorios de src/infrastructure/persistence/ (que usan la service-role
-- key) siguen escribiendo con normalidad sin necesitar política alguna.
-- `anon` y `authenticated` quedan con SELECT y nada más.
-- ============================================================

drop policy if exists "materias_write_mvp"             on public.materias;
drop policy if exists "temas_write_mvp"                on public.temas;
drop policy if exists "economistas_write_mvp"          on public.economistas;
drop policy if exists "casos_peru_write_mvp"           on public.casos_peru;
drop policy if exists "pensamiento_eventos_write_mvp"  on public.pensamiento_eventos;
drop policy if exists "escuelas_write_mvp"             on public.escuelas;
drop policy if exists "escenarios_write_mvp"           on public.escenarios;
drop policy if exists "escenario_respuestas_write_mvp" on public.escenario_respuestas;
drop policy if exists "categorias_recursos_write_mvp"  on public.categorias_recursos;
drop policy if exists "recursos_write_mvp"             on public.recursos;
drop policy if exists "indicadores_write_mvp"          on public.indicadores;
-- La tabla `config` sigue existiendo en la base aunque su vertical se haya
-- eliminado del código (no tenía ningún consumidor y sus 3 filas eran datos de
-- ejemplo inventados). Mientras la tabla siga ahí, su política de escritura
-- abierta también hay que quitarla. Si quieres eliminarla del todo:
--
--     drop table public.config;
drop policy if exists "config_write_mvp"               on public.config;

-- ------------------------------------------------------------
-- profiles: fuga de PII + escalada de privilegios
--
-- 1. "profiles_select_all ... using (true)" exponía el email y el rol de
--    todos los usuarios a cualquier visitante anónimo.
--
-- 2. "profiles_update_own ... using (auth.uid() = id)" no restringía
--    columnas: un usuario con rol 'lector' podía hacer
--
--        PATCH /rest/v1/profiles?id=eq.<su_propio_id>  {"rol":"admin"}
--
--    y auto-promoverse a administrador. Al no tener `with check`, además,
--    podía reasignar el `id` de su propia fila.
--
-- Nada en la aplicación escribe en `profiles` con la clave publicable
-- (CreateSupabaseBrowserClient no se usa en ningún sitio): tanto el listado
-- de /dashboard/usuarios como PATCH /api/profiles/[id] van por service-role.
-- Por eso se elimina la política de escritura en vez de acotarla.
-- ------------------------------------------------------------
drop policy if exists "profiles_select_all" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

-- Cada usuario ve únicamente su propia fila. GetCurrentUser() consulta
-- `profiles` con el cliente ligado a cookies (clave publicable), así que
-- necesita exactamente este permiso y ninguno más.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  using (auth.uid() = id);

-- ------------------------------------------------------------
-- Backfill: el trigger handle_new_user() solo crea el profile en el INSERT
-- de auth.users, así que cualquier cuenta registrada ANTES de aplicarse
-- aquella migración se quedó sin fila en `profiles`. Sin fila,
-- GetCurrentUser() cae al rol por defecto 'lector' y /dashboard redirige a
-- '/' — el panel queda inaccesible para todo el mundo.
-- ------------------------------------------------------------
-- Se arrastra `created_at` desde auth.users en vez de dejar el default now():
-- si no, todas las filas recreadas comparten el mismo instante y el "primer
-- usuario" que se promueve más abajo sale arbitrario en vez de ser el que
-- realmente se registró antes.
insert into public.profiles (id, email, nombre, created_at)
select u.id, u.email, u.raw_user_meta_data ->> 'nombre', u.created_at
from auth.users u
where u.email is not null
on conflict (id) do nothing;

-- ------------------------------------------------------------
-- Primer administrador. Sin esto no hay forma de entrar al panel: la app no
-- expone ningún camino para conceder el rol 'admin' a la primera cuenta.
-- Promueve a la cuenta registrada más antigua, y solo si todavía no existe
-- ningún admin (idempotente: re-ejecutar la migración no cambia nada).
-- ------------------------------------------------------------
update public.profiles
set rol = 'admin'
where id = (select id from public.profiles order by created_at asc limit 1)
  and not exists (select 1 from public.profiles where rol = 'admin');

-- ------------------------------------------------------------
-- Defensa en profundidad: aunque en el futuro alguien vuelva a añadir una
-- política de UPDATE permisiva sobre profiles, `rol` sigue siendo
-- inmodificable salvo desde service-role (las API routes de admin) o desde
-- SQL con un rol de superusuario.
-- ------------------------------------------------------------
create or replace function public.guard_profile_rol()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- `request.jwt.claims` solo esta definido cuando la peticion entra por
  -- PostgREST, que es la superficie que hay que defender. Una conexion SQL
  -- directa (migraciones, editor SQL del panel) lo deja en NULL y se permite:
  -- quien tiene acceso directo a la base puede saltarse cualquier trigger de
  -- todas formas, y bloquearlo solo dejaria sin salida para promover admins.
  if new.rol is distinct from old.rol
     and current_setting('request.jwt.claims', true) is not null
     and current_setting('request.jwt.claims', true)::jsonb ->> 'role'
         is distinct from 'service_role'
  then
    raise exception 'El rol solo puede modificarse desde el panel de administración'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_profiles_guard_rol on public.profiles;
create trigger trg_profiles_guard_rol
  before update on public.profiles
  for each row execute function public.guard_profile_rol();
