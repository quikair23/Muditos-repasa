-- =====================================================================
--  JUEGOS DE REPASO 6º · Base de datos (Supabase / PostgreSQL)
--  Se pega entero en Supabase → SQL Editor → Run. Se puede volver a
--  ejecutar sin perder datos (todo es "if not exists" / "or replace").
--
--  Solo se guarda: apodo, PIN cifrado (bcrypt) y progreso del juego.
--  Las tablas NO se pueden leer con la clave pública: solo se accede
--  a través de las funciones de abajo.
--
--  Todas las funciones públicas devuelven JSON:
--    {"ok": true, ...}   o   {"error": "CODIGO"}
--  (no lanzan excepciones, para que los contadores de fallos se guarden)
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.alumnos (
  usuario          text primary key check (usuario ~ '^[a-z0-9_.-]{3,20}$'),
  pin_hash         text not null,
  fallos           int  not null default 0,
  bloqueado_hasta  timestamptz,
  progreso         jsonb not null default '{}'::jsonb,
  creado           timestamptz not null default now(),
  actualizado      timestamptz not null default now()
);

create table if not exists public.sesiones (
  token    text primary key,
  usuario  text not null references public.alumnos(usuario) on delete cascade,
  caduca   timestamptz not null
);
create index if not exists sesiones_usuario on public.sesiones(usuario);

create table if not exists public.config (
  id                int primary key default 1 check (id = 1),
  codigo_clase      text not null default 'CAMBIAR',
  registro_abierto  boolean not null default false,
  clave_profe_hash  text,
  fallos_profe      int not null default 0,
  bloqueo_profe     timestamptz
);
insert into public.config (id) values (1) on conflict do nothing;

-- Nadie entra a las tablas directamente.
alter table public.alumnos  enable row level security;
alter table public.sesiones enable row level security;
alter table public.config   enable row level security;
revoke all on public.alumnos, public.sesiones, public.config from anon, authenticated;

-- ---------------------------------------------------------------------
--  Utilidades internas (no accesibles desde la web)
-- ---------------------------------------------------------------------
create or replace function public._nueva_sesion(p_usuario text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare t text := encode(extensions.gen_random_bytes(24), 'hex');
begin
  delete from sesiones where caduca < now();
  insert into sesiones(token, usuario, caduca) values (t, p_usuario, now() + interval '90 days');
  return t;
end $$;

create or replace function public._usuario_de(p_token text)
returns text language sql security definer set search_path = public as $$
  select usuario from sesiones where token = p_token and caduca > now();
$$;

-- Devuelve null si la clave es buena, o un código de error
create or replace function public._error_profe(p_clave text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare c config;
begin
  select * into c from config where id = 1 for update;
  if c.clave_profe_hash is null then return 'SIN_CLAVE_PROFE'; end if;
  if c.bloqueo_profe is not null and c.bloqueo_profe > now() then return 'BLOQUEADO'; end if;
  if coalesce(p_clave, '') = '' or extensions.crypt(p_clave, c.clave_profe_hash) <> c.clave_profe_hash then
    if c.fallos_profe + 1 >= 5 then
      update config set fallos_profe = 0, bloqueo_profe = now() + interval '15 minutes' where id = 1;
    else
      update config set fallos_profe = c.fallos_profe + 1 where id = 1;
    end if;
    return 'CLAVE_INCORRECTA';
  end if;
  update config set fallos_profe = 0, bloqueo_profe = null where id = 1;
  return null;
end $$;

-- ---------------------------------------------------------------------
--  Alumnos
-- ---------------------------------------------------------------------
create or replace function public.registrar(p_usuario text, p_pin text, p_codigo text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare c config; u text := lower(trim(coalesce(p_usuario, '')));
begin
  select * into c from config where id = 1;
  if not c.registro_abierto then return jsonb_build_object('error', 'REGISTRO_CERRADO'); end if;
  if upper(trim(coalesce(p_codigo, ''))) <> upper(c.codigo_clase) then return jsonb_build_object('error', 'CODIGO_INCORRECTO'); end if;
  if u !~ '^[a-z0-9_.-]{3,20}$' then return jsonb_build_object('error', 'USUARIO_NO_VALIDO'); end if;
  if coalesce(p_pin, '') !~ '^[0-9]{6}$' then return jsonb_build_object('error', 'PIN_NO_VALIDO'); end if;
  if exists (select 1 from alumnos where usuario = u) then return jsonb_build_object('error', 'USUARIO_EXISTE'); end if;
  insert into alumnos(usuario, pin_hash) values (u, extensions.crypt(p_pin, extensions.gen_salt('bf', 8)));
  return jsonb_build_object('ok', true, 'usuario', u, 'token', _nueva_sesion(u));
end $$;

create or replace function public.entrar(p_usuario text, p_pin text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare a alumnos; u text := lower(trim(coalesce(p_usuario, '')));
begin
  select * into a from alumnos where usuario = u for update;
  if not found then return jsonb_build_object('error', 'DATOS_INCORRECTOS'); end if;
  if a.bloqueado_hasta is not null and a.bloqueado_hasta > now() then
    return jsonb_build_object('error', 'BLOQUEADO', 'minutos', ceil(extract(epoch from a.bloqueado_hasta - now()) / 60));
  end if;
  if extensions.crypt(coalesce(p_pin, ''), a.pin_hash) <> a.pin_hash then
    if a.fallos + 1 >= 5 then
      update alumnos set fallos = 0, bloqueado_hasta = now() + interval '15 minutes' where usuario = u;
      return jsonb_build_object('error', 'BLOQUEADO', 'minutos', 15);
    end if;
    update alumnos set fallos = a.fallos + 1 where usuario = u;
    return jsonb_build_object('error', 'DATOS_INCORRECTOS', 'quedan', 5 - (a.fallos + 1));
  end if;
  update alumnos set fallos = 0, bloqueado_hasta = null where usuario = u;
  return jsonb_build_object('ok', true, 'usuario', u, 'token', _nueva_sesion(u));
end $$;

create or replace function public.salir(p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  delete from sesiones where token = p_token;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.cargar(p_token text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := _usuario_de(p_token); r jsonb;
begin
  if u is null then return jsonb_build_object('error', 'SESION_CADUCADA'); end if;
  select jsonb_build_object('ok', true, 'usuario', usuario, 'progreso', progreso) into r from alumnos where usuario = u;
  return r;
end $$;

-- Guarda el progreso de UN tema (p_clave), sin tocar los demás temas
create or replace function public.guardar(p_token text, p_clave text, p_datos jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u text := _usuario_de(p_token);
begin
  if u is null then return jsonb_build_object('error', 'SESION_CADUCADA'); end if;
  if coalesce(p_clave, '') !~ '^[a-zA-Z0-9_-]{1,40}$' then return jsonb_build_object('error', 'CLAVE_NO_VALIDA'); end if;
  if octet_length(p_datos::text) > 400000 then return jsonb_build_object('error', 'DEMASIADO_GRANDE'); end if;
  update alumnos set progreso = progreso || jsonb_build_object(p_clave, p_datos), actualizado = now() where usuario = u;
  return jsonb_build_object('ok', true);
end $$;

-- Para la tarea programada que mantiene el proyecto activo
create or replace function public.ping()
returns jsonb language sql security definer set search_path = public as $$
  select jsonb_build_object('ok', true, 'n', (select count(*) from config));
$$;

-- ---------------------------------------------------------------------
--  Profesor (todas piden la clave del profesor; 5 fallos = 15 min de bloqueo)
-- ---------------------------------------------------------------------
-- Se usa UNA sola vez desde el SQL Editor, para poner la clave inicial:
--   select profe_inicializar('una-clave-larga');
create or replace function public.profe_inicializar(p_clave text)
returns text language plpgsql security definer set search_path = public, extensions as $$
begin
  if length(p_clave) < 8 then return 'La clave debe tener al menos 8 caracteres.'; end if;
  update config set clave_profe_hash = extensions.crypt(p_clave, extensions.gen_salt('bf', 10))
  where id = 1 and clave_profe_hash is null;
  if not found then return 'Ya había una clave. No se ha cambiado.'; end if;
  return 'Clave del profesor guardada.';
end $$;

create or replace function public.profe_estado(p_clave text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := _error_profe(p_clave); r jsonb;
begin
  if e is not null then return jsonb_build_object('error', e); end if;
  select jsonb_build_object('ok', true,
    'codigo_clase', c.codigo_clase,
    'registro_abierto', c.registro_abierto,
    'alumnos', coalesce((select jsonb_agg(jsonb_build_object('usuario', a.usuario, 'creado', a.creado,
                 'bloqueado', a.bloqueado_hasta is not null and a.bloqueado_hasta > now()) order by a.usuario) from alumnos a), '[]'::jsonb))
  into r from config c where c.id = 1;
  return r;
end $$;

create or replace function public.profe_config(p_clave text, p_codigo text, p_abierto boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := _error_profe(p_clave);
begin
  if e is not null then return jsonb_build_object('error', e); end if;
  if length(trim(coalesce(p_codigo, ''))) < 4 then return jsonb_build_object('error', 'CODIGO_CORTO'); end if;
  update config set codigo_clase = upper(trim(p_codigo)), registro_abierto = coalesce(p_abierto, false) where id = 1;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.profe_restablecer_pin(p_clave text, p_usuario text, p_pin text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare e text := _error_profe(p_clave); u text := lower(trim(coalesce(p_usuario, '')));
begin
  if e is not null then return jsonb_build_object('error', e); end if;
  if coalesce(p_pin, '') !~ '^[0-9]{6}$' then return jsonb_build_object('error', 'PIN_NO_VALIDO'); end if;
  update alumnos set pin_hash = extensions.crypt(p_pin, extensions.gen_salt('bf', 8)), fallos = 0, bloqueado_hasta = null
  where usuario = u;
  if not found then return jsonb_build_object('error', 'NO_EXISTE'); end if;
  delete from sesiones where usuario = u;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.profe_borrar(p_clave text, p_usuario text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := _error_profe(p_clave);
begin
  if e is not null then return jsonb_build_object('error', e); end if;
  delete from alumnos where usuario = lower(trim(coalesce(p_usuario, '')));
  if not found then return jsonb_build_object('error', 'NO_EXISTE'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.profe_cambiar_clave(p_clave text, p_nueva text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare e text := _error_profe(p_clave);
begin
  if e is not null then return jsonb_build_object('error', e); end if;
  if length(coalesce(p_nueva, '')) < 8 then return jsonb_build_object('error', 'CLAVE_CORTA'); end if;
  update config set clave_profe_hash = extensions.crypt(p_nueva, extensions.gen_salt('bf', 10)) where id = 1;
  return jsonb_build_object('ok', true);
end $$;

-- ---------------------------------------------------------------------
--  Permisos: la web (anon) solo puede llamar a las funciones públicas
-- ---------------------------------------------------------------------
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.registrar(text, text, text), public.entrar(text, text), public.salir(text),
  public.cargar(text), public.guardar(text, text, jsonb), public.ping(),
  public.profe_estado(text), public.profe_config(text, text, boolean),
  public.profe_restablecer_pin(text, text, text), public.profe_borrar(text, text),
  public.profe_cambiar_clave(text, text)
to anon;
-- profe_inicializar y las funciones que empiezan por "_" NO se dan a la web.
