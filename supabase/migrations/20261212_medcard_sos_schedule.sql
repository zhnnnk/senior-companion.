-- Senior Companion: Медкарта, SOS-103, одноразовые напоминания, доступ staff к profiles и двуязычные поля checkins
-- Выполните этот скрипт в Supabase Dashboard -> SQL Editor (идемпотентный).

-- 1. Таблица medical_cards (Медкарта пациента для вкладки «Медкарта» и экстренной карточки SOS — 103)
create table if not exists public.medical_cards (
    id uuid primary key default gen_random_uuid(),
    patient_name text not null unique,
    full_name text null,
    age text null,
    blood_type text null,
    allergies text null,
    chronic_diseases text null,
    medications text null,
    address text null,
    photo_url text null,
    updated_at timestamptz not null default now(),
    updated_by uuid references auth.users(id) on delete set null
);

grant select, insert, update, delete on table public.medical_cards to authenticated;
alter table public.medical_cards enable row level security;

drop policy if exists "Authenticated read medical_cards" on public.medical_cards;
create policy "Authenticated read medical_cards"
    on public.medical_cards for select to authenticated
    using (
        public.current_user_role() = 'staff'
        or lower(trim(patient_name)) = lower(trim(public.current_user_patient_name()))
    );

drop policy if exists "Staff manage medical_cards" on public.medical_cards;
create policy "Staff manage medical_cards"
    on public.medical_cards for all to authenticated
    using (public.current_user_role() = 'staff')
    with check (public.current_user_role() = 'staff');

-- 2. Расписание care_plans: режим «Күн сайын» (daily) и «Бір реттік» (once) с датой YYYY-MM-DD и last_sent_date
alter table public.care_plans
    add column if not exists schedule_type text not null default 'daily',
    add column if not exists scheduled_date date null,
    add column if not exists last_sent_date date null;

-- 3. Доступ медперсонала к списку всех пациентов из profiles
drop policy if exists "Staff read all profiles" on public.profiles;
create policy "Staff read all profiles"
    on public.profiles for select to authenticated
    using (
        id = auth.uid()
        or public.current_user_role() = 'staff'
    );

-- 4. Двуязычные поля (ҚАЗ / РУС) в checkins для переключения языка карточек
alter table public.checkins
    add column if not exists emotional_state_kk text null,
    add column if not exists emotional_state_ru text null,
    add column if not exists summary_kk text null,
    add column if not exists summary_ru text null,
    add column if not exists clinical_summary_kk text null,
    add column if not exists clinical_summary_ru text null,
    add column if not exists relative_alert_text_kk text null,
    add column if not exists relative_alert_text_ru text null,
    add column if not exists advice_for_family_kk text null,
    add column if not exists advice_for_family_ru text null;

-- 5. Ручное закрытие тревог («Қаралды / Снять тревогу») в таблице checkins
alter table public.checkins
    add column if not exists is_resolved boolean not null default false,
    add column if not exists resolved_at timestamptz null;

grant update on table public.checkins to authenticated;

drop policy if exists "Authenticated resolve checkins" on public.checkins;
create policy "Authenticated resolve checkins"
    on public.checkins for update to authenticated
    using (
        public.current_user_role() = 'staff'
        or lower(trim(senior_name)) = lower(trim(public.current_user_patient_name()))
    )
    with check (
        public.current_user_role() = 'staff'
        or lower(trim(senior_name)) = lower(trim(public.current_user_patient_name()))
    );

-- 6. Архивация пациентов (is_archived) и удаление истории чекинов медперсоналом
alter table public.medical_cards
    add column if not exists is_archived boolean not null default false;

grant select on table public.medical_cards to anon;
grant delete on table public.checkins to authenticated;

drop policy if exists "Bot read medical_cards archive status" on public.medical_cards;
create policy "Bot read medical_cards archive status"
    on public.medical_cards for select to anon
    using (true);

drop policy if exists "Staff delete checkins" on public.checkins;
create policy "Staff delete checkins"
    on public.checkins for delete to authenticated
    using (public.current_user_role() = 'staff');

-- 7. Контактные поля в Медкарте (телефон пациента, Telegram username, контакт родственника / сиделки)
alter table public.medical_cards
    add column if not exists phone text null,
    add column if not exists telegram_username text null,
    add column if not exists emergency_contact text null;
