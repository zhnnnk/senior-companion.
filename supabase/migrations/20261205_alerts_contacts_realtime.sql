-- Senior Companion: обработка тревог, быстрая связь с пациентом и Realtime.
-- Выполните этот скрипт один раз в Supabase → SQL Editor.
-- Скрипт идемпотентный: существующие таблицы и данные не изменяются, только добавляются колонки.

-- 1. Обработка тревоги: статус и время реакции сотрудника
alter table public.checkins add column if not exists status text;              -- 'resolved' после обработки
alter table public.checkins add column if not exists resolved boolean not null default false;
alter table public.checkins add column if not exists resolved_at timestamptz;
alter table public.checkins add column if not exists resolved_by uuid;
alter table public.checkins add column if not exists resolved_by_name text;

-- Необязательное поле давления (например "130/85"). Если бот его не заполняет,
-- дашборд пытается найти показатели давления в тексте расшифровки и сводок.
alter table public.checkins add column if not exists blood_pressure text;

-- 2. Быстрая связь: телефон и Telegram username пациента в расписании медперсонала
alter table public.care_plans add column if not exists patient_phone text;
alter table public.care_plans add column if not exists patient_telegram text;

-- Безопасная отметка «Тревога обработана»: меняет только поля обработки
-- и только для записей с уровнем риска red. Доступно лишь вошедшим пользователям.
create or replace function public.resolve_checkin(p_checkin_id text)
returns setof public.checkins
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_name text;
begin
  if v_uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  select coalesce(nullif(trim(full_name), ''), 'staff') into v_name
  from public.profiles where id = v_uid;

  return query
  update public.checkins c
     set status = 'resolved',
         resolved = true,
         resolved_at = coalesce(c.resolved_at, now()),
         resolved_by = coalesce(c.resolved_by, v_uid),
         resolved_by_name = coalesce(c.resolved_by_name, v_name)
   where c.id::text = p_checkin_id
     and c.risk_level = 'red'
  returning c.*;
end;
$$;

revoke all on function public.resolve_checkin(text) from public, anon;
grant execute on function public.resolve_checkin(text) to authenticated;

-- 3. Realtime: публикуем вставки/обновления таблицы checkins
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'checkins'
  ) then
    alter publication supabase_realtime add table public.checkins;
  end if;
end
$$;
