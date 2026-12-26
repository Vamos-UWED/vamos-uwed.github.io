-- ¡Vamos! База данных для Supabase.
-- Как запустить: Supabase → SQL Editor → New query → вставить весь файл → Run.
-- Файл можно запускать повторно.

-- ---------- таблицы ----------
create table if not exists public.profiles (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  nick text not null default '' check (char_length(nick) <= 24),
  avatar text not null default '' check (avatar = '' or avatar ~ '^a[0-9]{1,2}$' or (avatar ~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' and char_length(avatar) <= 40000)),
  created_at timestamptz not null default now()
);

create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}' check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  xp int not null default 0,
  week_xp int not null default 0,
  week date not null default date_trunc('week', now())::date,
  lessons int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (user_id uuid primary key references auth.users on delete cascade);

create table if not exists public.ai_usage (
  user_id uuid references auth.users on delete cascade,
  day date not null default current_date,
  n int not null default 0,
  primary key (user_id, day)
);

-- настройки сайта, свои уроки и тексты админа: одна строка, читают все
create table if not exists public.site (id int primary key check (id = 1), data jsonb not null default '{}' check (jsonb_typeof(data) = 'object'));

-- что админ решил про ученика: доступ, поправка очков, рейтинг
create table if not exists public.controls (
  user_id uuid primary key references auth.users on delete cascade,
  blocked boolean not null default false,
  hidden boolean not null default false,
  adj int not null default 0,
  reset_at timestamptz,
  kick_at timestamptz
);
create table if not exists public.inbox (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  body text not null check (char_length(body) <= 300),
  at timestamptz not null default now()
);
create index if not exists inbox_user on public.inbox (user_id);
create table if not exists public.admin_log (id bigint generated always as identity primary key, at timestamptz not null default now(), who uuid, text text not null);

-- ---------- очки считает сервер, чтобы рейтинг было трудно накрутить ----------
create or replace function public.progress_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  -- очки без поправки админа: поправка хранится отдельно в controls.adj
  want int := least(greatest(coalesce((new.data->>'xp')::numeric, 0) - coalesce((new.data->>'adjd')::numeric, 0), 0), 10000000)::int;
  cur date := date_trunc('week', now())::date;
  gained int;
  c public.controls;
begin
  select * into c from public.controls where user_id = new.user_id;
  if c.blocked then raise exception 'blocked' using errcode = '42501'; end if;
  -- прогресс обнулён, а открытая вкладка присылает старый: пропускаем
  if c.reset_at is not null and coalesce((new.data->>'rst')::numeric, 0) < floor(extract(epoch from c.reset_at) * 1000) then return null; end if;
  if tg_op = 'INSERT' then
    new.xp := least(want, 3000);           -- очки, набранные до входа
    new.week_xp := new.xp;
    new.last_week := null; new.last_xp := 0;
  else
    -- не больше 60 очков сразу плюс 30 за каждую прошедшую секунду
    gained := least(greatest(want - old.xp, 0), 60 + 30 * least(extract(epoch from now() - old.updated_at), 100000)::int);
    new.xp := old.xp + gained;
    if old.week = cur then new.last_week := old.last_week; new.last_xp := old.last_xp; else new.last_week := old.week; new.last_xp := old.week_xp; end if;
    new.week_xp := case when old.week = cur then old.week_xp else 0 end + gained;
  end if;
  new.week := cur;
  new.lessons := case when jsonb_typeof(new.data->'stars') = 'object' then (select count(*) from jsonb_object_keys(new.data->'stars')) else 0 end;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists progress_guard on public.progress;
create trigger progress_guard before insert or update on public.progress for each row execute function public.progress_guard();

-- ---------- доступ: каждый видит и меняет только своё ----------
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.admins   enable row level security;
alter table public.ai_usage enable row level security;
alter table public.site      enable row level security;
alter table public.controls  enable row level security;
alter table public.inbox     enable row level security;
alter table public.admin_log enable row level security;

drop policy if exists site_read on public.site;
create policy site_read on public.site for select to anon, authenticated using (true);

drop policy if exists own_profile on public.profiles;
create policy own_profile on public.profiles for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists own_progress on public.progress;
create policy own_progress on public.progress for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke all on public.profiles, public.progress, public.admins, public.ai_usage, public.site, public.controls, public.inbox, public.admin_log from anon, authenticated;
grant select, insert, update on public.progress to authenticated;
grant select on public.site to anon, authenticated;
-- у остальных таблиц нет правил и прав: из браузера их не прочитать и не изменить

-- ---------- функции для сайта ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- ---------- внешность и сообщения ----------
-- look: что надето (рамка, тег, шапка...), только короткие коды вещей. pid: открытый номер для сообщений, настоящий номер аккаунта никому не виден
alter table public.profiles add column if not exists look text not null default '' check (look ~ '^[a-z0-9:,-]{0,200}$');
alter table public.profiles add column if not exists pid uuid not null default gen_random_uuid();
alter table public.profiles add column if not exists seen_at timestamptz;
create unique index if not exists profiles_pid on public.profiles (pid);
alter table public.controls add column if not exists mute_till timestamptz;
-- монеты, которые дал или забрал админ, и приз победителю недели: вид короны и бонусы через запятую, срок
alter table public.controls add column if not exists coins int not null default 0;
alter table public.controls add column if not exists prize text not null default '' check (prize ~ '^[a-z,]{0,60}$');
alter table public.controls add column if not exists prize_till timestamptz;
-- итог прошлой недели, чтобы было видно победителя
alter table public.progress add column if not exists last_week date;
alter table public.progress add column if not exists last_xp int not null default 0;

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  room text check (room in ('plaza', 'espanol', 'ayuda')),
  from_id uuid not null references auth.users on delete cascade,
  to_id uuid references auth.users on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  gift text not null default '' check (gift ~ '^[a-z0-9-]{0,24}$'),
  re bigint references public.messages on delete set null,
  at timestamptz not null default now(),
  check ((room is null) <> (to_id is null))
);
create index if not exists messages_room on public.messages (room, id) where room is not null;
create index if not exists messages_to on public.messages (to_id, id) where to_id is not null;
create index if not exists messages_from on public.messages (from_id, id);
create index if not exists messages_re on public.messages (re) where re is not null;
-- до какого сообщения дочитал: key = комната, номер собеседника или bell
create table if not exists public.reads (user_id uuid references auth.users on delete cascade, key text, last bigint not null default 0, primary key (user_id, key));
create table if not exists public.blocks (user_id uuid references auth.users on delete cascade, other_id uuid references auth.users on delete cascade, primary key (user_id, other_id));
create table if not exists public.reports (
  id bigint generated always as identity primary key,
  msg_id bigint not null, by_id uuid not null references auth.users on delete cascade, from_id uuid not null references auth.users on delete cascade,
  body text not null, private boolean not null, at timestamptz not null default now(), unique (msg_id, by_id)
);
-- заходы на сайт: когда пришёл и когда был виден последний раз. Старше 60 дней удаляются
create table if not exists public.visits (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  started timestamptz not null default now(),
  last timestamptz not null default now()
);
create index if not exists visits_user on public.visits (user_id, id);
create index if not exists visits_last on public.visits (last);
alter table public.visits enable row level security;
revoke all on public.visits from anon, authenticated;

alter table public.messages enable row level security;
alter table public.reads    enable row level security;
alter table public.blocks   enable row level security;
alter table public.reports  enable row level security;
-- правил нет: таблицы открываются только через функции ниже
revoke all on public.messages, public.reads, public.blocks, public.reports, public.profiles from anon, authenticated;
grant select, insert (user_id, nick, avatar, look), update (user_id, nick, avatar, look) on public.profiles to authenticated;

-- кто написал: имя, аватарка, внешность. Без почты и номера аккаунта
-- внешность вместе с короной победителя. Корону ставит только сервер, пока действует приз: из браузера её не приписать
create or replace function public.look_now(uid uuid, l text) returns text
language sql stable security definer set search_path = '' as $$
  select regexp_replace(coalesce(l, ''), '(^|,)w:[^,]*', '', 'g')
    || coalesce((select ',w:' || split_part(c.prize, ',', 1) from public.controls c where c.user_id = uid and c.prize <> '' and c.prize_till > now()), '')
$$;
create or replace function public.face(uid uuid, photo boolean) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('pid', p.pid, 'nick', p.nick, 'avatar', case when photo or p.avatar not like 'data:%' then p.avatar else '' end, 'look', public.look_now(uid, p.look),
    'adm', exists (select 1 from public.admins a where a.user_id = uid), 'on', v.ok and coalesce(p.seen_at > now() - interval '2 minutes', false),
    -- когда был на сайте: 0 = ещё ни разу, null = человек скрыл это в настройках или заблокировал смотрящего. Админ видит всегда
    'seen', case when v.ok then coalesce(floor(extract(epoch from p.seen_at) * 1000), 0) end)
  from public.profiles p cross join lateral (select public.is_admin() or (
      coalesce((select g.data->>'lastin' from public.progress g where g.user_id = uid), '') <> 'off'
      and not exists (select 1 from public.blocks b where b.user_id = uid and b.other_id = auth.uid())) as ok) v
  where p.user_id = uid
$$;
create or replace function public.pid_user(p uuid) returns uuid
language sql stable security definer set search_path = '' as $$ select user_id from public.profiles where pid = p $$;

create or replace function public.chat_send(p_room text, p_peer uuid, p_body text, p_gift text default '', p_re bigint default null) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid(); other uuid; boss boolean := public.is_admin(); c public.controls; t text; new_id bigint;
begin
  if me is null then raise exception 'signed_out'; end if;
  perform pg_advisory_xact_lock(hashtext(me::text)); -- иначе лимит можно обойти, отправив всё разом
  select * into c from public.controls where user_id = me;
  if c.blocked then raise exception 'blocked'; end if;
  if not boss then
    if c.mute_till > now() then raise exception 'muted'; end if;
    if (select data->>'chat' from public.site where id = 1) = 'false' then raise exception 'off'; end if;
    if (select count(*) from public.messages where from_id = me and at > now() - interval '30 seconds') >= 8
      or (select count(*) from public.messages where from_id = me and at > now() - interval '1 day') >= 500 then raise exception 'slow'; end if;
  end if;
  if coalesce((select btrim(nick) from public.profiles where user_id = me), '') = '' then raise exception 'noname'; end if;
  -- убираем невидимые управляющие знаки и лишние пустые строки
  t := btrim(regexp_replace(regexp_replace(coalesce(p_body, ''), '[\x01-\x09\x0B-\x1F\x7F\u202A-\u202E\u2066-\u2069]', '', 'g'), '\n{3,}', E'\n\n', 'g'), E' \n');
  if char_length(t) not between 1 and 500 then raise exception 'empty'; end if;
  if (p_room is null) = (p_peer is null) then raise exception 'bad'; end if;
  if p_peer is not null then
    other := public.pid_user(p_peer);
    if other is null or other = me then raise exception 'gone'; end if;
    if exists (select 1 from public.blocks where (user_id = me and other_id = other) or (user_id = other and other_id = me)) then raise exception 'closed'; end if;
    if not boss and not exists (select 1 from public.messages where from_id = other and to_id = me) then
      if (select data->>'dm' from public.progress where user_id = other) = 'off' then raise exception 'closed'; end if;
      -- новым людям, которые ещё не ответили: не больше 15 человек в день и 5 сообщений каждому
      if (select count(*) from public.messages where from_id = me and to_id = other) >= 5 then raise exception 'wait'; end if;
      if (select count(distinct to_id) from public.messages m where m.from_id = me and m.to_id <> other and m.at > now() - interval '1 day'
          and not exists (select 1 from public.messages r where r.from_id = m.to_id and r.to_id = me)) >= 15 then raise exception 'slow'; end if;
    end if;
    if p_gift <> '' and (select count(*) from public.messages where from_id = me and gift <> '' and at > now() - interval '1 day') >= 10 then raise exception 'slow'; end if;
  else p_gift := ''; end if;
  insert into public.messages (room, from_id, to_id, body, gift, re)
  values (p_room, me, other, t, coalesce(p_gift, ''), (select id from public.messages where id = p_re and room = p_room))
  returning id into new_id;
  return new_id;
end $$;

-- Сообщения комнаты или личной переписки. ids нужны, чтобы убрать с экрана удалённые
create or replace function public.chat_list(p_room text, p_peer uuid, p_after bigint default 0, p_before bigint default 0) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid(); other uuid; r jsonb;
begin
  if me is null then raise exception 'signed_out'; end if;
  if (select blocked from public.controls where user_id = me) then raise exception 'blocked'; end if;
  if p_room is null then other := public.pid_user(p_peer); if other is null then raise exception 'gone'; end if; end if;
  with a as (
    select m.* from public.messages m
    where case when p_room is not null then m.room = p_room and not exists (select 1 from public.blocks b where b.user_id = me and b.other_id = m.from_id)
      else (m.from_id = me and m.to_id = other) or (m.from_id = other and m.to_id = me) end
      and (p_before = 0 or m.id < p_before)
    order by m.id desc limit 60
  ), n as (select * from a where id > p_after)
  select jsonb_build_object(
    'ids', coalesce((select jsonb_agg(id order by id) from a), '[]'::jsonb),
    'msgs', coalesce((select jsonb_agg(jsonb_build_object('id', n.id, 'pid', p.pid, 'mine', n.from_id = me, 'body', n.body, 'gift', n.gift, 'at', floor(extract(epoch from n.at) * 1000),
       're', (select jsonb_build_object('nick', q.nick, 'body', left(o.body, 80), 'mine', o.from_id = me) from public.messages o join public.profiles q on q.user_id = o.from_id where o.id = n.re)) order by n.id)
       from n join public.profiles p on p.user_id = n.from_id), '[]'::jsonb),
    'people', coalesce((select jsonb_object_agg(f.j->>'pid', f.j) from (select public.face(x.from_id, true) as j from (select distinct from_id from n) x) f where f.j is not null), '{}'::jsonb),
    'peer', case when other is not null then public.face(other, p_after = 0) end,
    'now', case when other is null then coalesce((select jsonb_object_agg(f.j->>'pid', f.j->'on') from (select public.face(x.from_id, false) as j from (select distinct from_id from a) x) f where f.j is not null), '{}'::jsonb) end,
    'read', case when other is not null then coalesce((select last from public.reads where user_id = other and key = me::text), 0) end) into r;
  return r;
end $$;

create or replace function public.chat_read(p_key text, p_peer uuid, p_last bigint) returns void
language plpgsql security definer set search_path = '' as $$
declare k text := case when p_peer is not null then public.pid_user(p_peer)::text else p_key end;
begin
  if auth.uid() is null or k is null or (p_peer is null and k not in ('plaza', 'espanol', 'ayuda', 'bell')) then return; end if;
  insert into public.reads as r (user_id, key, last) values (auth.uid(), k, least(p_last, coalesce((select max(id) from public.messages), 0)))
  on conflict (user_id, key) do update set last = greatest(r.last, excluded.last);
end $$;

-- Список переписок и комнат
create or replace function public.chat_home() returns jsonb
language sql stable security definer set search_path = '' as $$
  with me as (select auth.uid() as id),
  d as (
    select distinct on (o) o, m.id, m.body, m.gift, m.at, m.from_id from (
      select case when m.from_id = me.id then m.to_id else m.from_id end as o, m.* from public.messages m, me where m.to_id is not null and (m.from_id = me.id or m.to_id = me.id)
    ) m order by o, m.id desc
  )
  select jsonb_build_object(
    'dialogs', coalesce((select jsonb_agg(x.j order by x.id desc) from (
      select d.id, public.face(d.o, true) || jsonb_build_object('last', left(d.body, 80), 'gift', d.gift, 'mine', d.from_id = me.id, 'at', floor(extract(epoch from d.at) * 1000),
        'n', (select count(*) from (select 1 from public.messages u where u.from_id = d.o and u.to_id = me.id and u.id > coalesce((select last from public.reads where user_id = me.id and key = d.o::text), 0) limit 99) z),
        'shut', exists (select 1 from public.blocks b where b.user_id = me.id and b.other_id = d.o)) as j
      from d, me where exists (select 1 from public.profiles p where p.user_id = d.o) order by d.id desc limit 100) x), '[]'::jsonb),
    'rooms', (select jsonb_object_agg(r.k, (select jsonb_build_object('nick', p.nick, 'last', left(m.body, 80), 'at', floor(extract(epoch from m.at) * 1000)) from public.messages m join public.profiles p on p.user_id = m.from_id
      where m.room = r.k and not exists (select 1 from public.blocks b where b.user_id = me.id and b.other_id = m.from_id) order by m.id desc limit 1)) from (values ('plaza'), ('espanol'), ('ayuda')) r(k), me))
  from me where me.id is not null
$$;

-- Люди для раздела «Сообщения»: сначала те, кто сейчас на сайте. Скрытых из рейтинга здесь нет
create or replace function public.chat_people(p_photo boolean default true) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'signed_out'; end if;
  if (select blocked from public.controls where user_id = me) then raise exception 'blocked'; end if;
  return coalesce((select jsonb_agg(f.j order by (f.j->>'on')::boolean desc, (f.j->>'seen')::numeric desc nulls last) from (
    select public.face(x.user_id, p_photo) as j from (
      select p.user_id from public.profiles p left join public.progress g using (user_id) left join public.controls c using (user_id)
      where p.user_id <> me and p.nick <> '' and not coalesce(c.blocked, false) and not coalesce(c.hidden, false) and coalesce(g.data->>'hide', '') <> 'on'
        and not exists (select 1 from public.blocks b where b.user_id = me and b.other_id = p.user_id)
      order by p.seen_at desc nulls last limit 60) x) f), '[]'::jsonb);
end $$;

-- Колокольчик: что нового
create or replace function public.pulse(p_gifts bigint default 0) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); bell bigint; r jsonb;
begin
  if me is null then return null; end if;
  bell := coalesce((select last from public.reads where user_id = me and key = 'bell'), 0);
  select jsonb_build_object(
    'on', coalesce((select data->>'chat' from public.site where id = 1), 'true') <> 'false',
    'mute', coalesce((select floor(extract(epoch from mute_till) * 1000) from public.controls where user_id = me and mute_till > now()), 0),
    'dm', coalesce((select jsonb_agg(y.j order by y.id desc) from (
      select x.id, public.face(x.from_id, false) || jsonb_build_object('id', x.id, 'n', x.n, 'body', left(m.body, 90), 'gift', m.gift, 'at', floor(extract(epoch from m.at) * 1000)) as j
      from (select u.from_id, max(u.id) as id, count(*) as n from public.messages u left join public.reads d on d.user_id = me and d.key = u.from_id::text
            where u.to_id = me and u.id > coalesce(d.last, 0) and not exists (select 1 from public.blocks b where b.user_id = me and b.other_id = u.from_id) group by u.from_id) x join public.messages m on m.id = x.id
      order by x.id desc limit 20) y where y.j is not null), '[]'::jsonb),
    're', coalesce((select jsonb_agg(y.j order by y.id desc) from (
      select m.id, public.face(m.from_id, false) || jsonb_build_object('id', m.id, 'room', m.room, 'body', left(m.body, 90), 'at', floor(extract(epoch from m.at) * 1000)) as j
      from public.messages o join public.messages m on m.re = o.id left join public.reads d on d.user_id = me and d.key = m.room
      where o.from_id = me and m.from_id <> me and m.id > greatest(bell, coalesce(d.last, 0)) and not exists (select 1 from public.blocks b where b.user_id = me and b.other_id = m.from_id)
      order by m.id desc limit 10) y where y.j is not null), '[]'::jsonb),
    'rooms', (select jsonb_object_agg(k.k, (select count(*) from (select 1 from public.messages m where m.room = k.k and m.from_id <> me and m.id > k.last and not exists (select 1 from public.blocks b where b.user_id = me and b.other_id = m.from_id) limit 99) z))
      from (select v.k, coalesce(d.last, 9223372036854775807) as last from (values ('plaza'), ('espanol'), ('ayuda')) v(k) left join public.reads d on d.user_id = me and d.key = v.k) k),
    'gifts', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'gift', g.gift, 'nick', p.nick) order by g.id) from (select * from public.messages where to_id = me and gift <> '' and id > p_gifts order by id limit 20) g join public.profiles p on p.user_id = g.from_id), '[]'::jsonb),
    'tick', coalesce((select c.coins || '/' || c.prize || '/' || coalesce(extract(epoch from c.prize_till)::bigint, 0) from public.controls c where c.user_id = me), '') || '/' || coalesce((select max(i.id) from public.inbox i where i.user_id = me), 0),
    'reports', case when public.is_admin() then (select count(*) from public.reports) else 0 end) into r;
  return r;
end $$;

-- Человек на сайте. Перерыв больше 10 минут считается новым заходом
create or replace function public.visit() returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if me is null then return; end if;
  perform pg_advisory_xact_lock(hashtextextended(me::text, 7)); -- две вкладки не создадут два захода
  update public.visits set last = now() where id = (select v.id from public.visits v where v.user_id = me order by v.id desc limit 1) and last > now() - interval '10 minutes';
  if not found then
    insert into public.visits (user_id) values (me);
    delete from public.visits where last < now() - interval '60 days';
  end if;
  update public.profiles set seen_at = now() where user_id = me;
end $$;

-- Карточка человека
create or replace function public.person(p_pid uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare me uuid := auth.uid(); u uuid := public.pid_user(p_pid); num text;
begin
  if me is null then raise exception 'signed_out'; end if;
  if u is null then raise exception 'gone'; end if;
  return public.face(u, true) || (select jsonb_build_object('xp', greatest(coalesce(g.xp, 0) + coalesce(c.adj, 0), 0), 'lessons', coalesce(g.lessons, 0),
      'streak', case when g.data->>'streak' ~ '^[0-9]{1,4}$' and g.updated_at > now() - interval '2 days' then (g.data->>'streak')::int else 0 end,
      'ach', case when jsonb_typeof(g.data->'ach') = 'object' then (select count(*) from jsonb_object_keys(g.data->'ach')) else 0 end,
      'since', p.created_at, 'mine', u = me, 'shut', exists (select 1 from public.blocks where user_id = me and other_id = u),
      'dm', coalesce(g.data->>'dm', '') <> 'off' or public.is_admin() or exists (select 1 from public.messages where from_id = u and to_id = me),
      'uid', case when public.is_admin() then u end)
    from public.profiles p left join public.progress g on g.user_id = u left join public.controls c on c.user_id = u where p.user_id = u);
end $$;

create or replace function public.chat_delete(p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
declare m public.messages;
begin
  select * into m from public.messages where id = p_id; if not found then return; end if;
  -- админ удаляет в комнатах и то, на что пожаловались; остальные только своё
  if m.from_id = auth.uid() then delete from public.messages where id = p_id;
  elsif public.is_admin() and (m.room is not null or exists (select 1 from public.reports where msg_id = p_id)) then
    delete from public.messages where id = p_id;
    insert into public.admin_log (who, text) values (auth.uid(), 'Удалил сообщение: ' || left((select nick from public.profiles where user_id = m.from_id), 24) || ': ' || left(m.body, 100));
  else raise exception 'forbidden' using errcode = '42501'; end if;
end $$;

create or replace function public.chat_block(p_pid uuid, p_on boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare u uuid := public.pid_user(p_pid);
begin
  if auth.uid() is null or u is null or u = auth.uid() then return; end if;
  if p_on then insert into public.blocks values (auth.uid(), u) on conflict do nothing; else delete from public.blocks where user_id = auth.uid() and other_id = u; end if;
end $$;

create or replace function public.chat_report(p_id bigint) returns void
language plpgsql security definer set search_path = '' as $$
declare m public.messages;
begin
  select * into m from public.messages where id = p_id and from_id <> auth.uid() and (room is not null or to_id = auth.uid()); if not found then return; end if;
  if (select count(*) from public.reports where by_id = auth.uid() and at > now() - interval '1 day') >= 20 then raise exception 'slow'; end if;
  insert into public.reports (msg_id, by_id, from_id, body, private) values (m.id, auth.uid(), m.from_id, m.body, m.room is null) on conflict do nothing;
end $$;

create or replace function public.chat_reports(p_close bigint default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if p_close is not null then delete from public.reports where msg_id = p_close; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', x.msg_id, 'n', x.n, 'uid', x.from_id, 'nick', p.nick, 'avatar', p.avatar, 'look', p.look, 'body', x.body, 'private', x.private, 'at', x.at,
      'live', exists (select 1 from public.messages m where m.id = x.msg_id), 'mute', coalesce(c.mute_till > now(), false)) order by x.at desc)
    from (select msg_id, from_id, body, private, count(*) as n, max(at) as at from public.reports group by 1, 2, 3, 4 order by 6 desc limit 100) x join public.profiles p on p.user_id = x.from_id left join public.controls c on c.user_id = x.from_id), '[]'::jsonb);
end $$;

-- Рейтинг: только имя, аватарка, внешность и очки. Виден всем, даже без входа. Почты и номера аккаунтов здесь нет.
drop function if exists public.leaderboard(boolean);
create function public.leaderboard(weekly boolean default true)
returns table (nick text, avatar text, look text, pid uuid, xp int, lessons int, place int, mine boolean)
language sql stable security definer set search_path = '' as $$
  with t as (
    select g.user_id, coalesce(p.nick, '') as nick, coalesce(p.avatar, '') as avatar, coalesce(p.look, '') as look, p.pid, g.lessons,
           case when weekly then g.week_xp else greatest(g.xp + coalesce(c.adj, 0), 0) end as xp, g.updated_at
    from public.progress g left join public.profiles p using (user_id) left join public.controls c using (user_id)
    where not coalesce(c.blocked, false) and not coalesce(c.hidden, false) and coalesce(g.data->>'hide', '') <> 'on'
      and (not weekly or g.week = date_trunc('week', now())::date)
  ), r as (select t.*, (row_number() over (order by t.xp desc, t.updated_at))::int as place from t where t.xp > 0)
  select r.nick, r.avatar, public.look_now(r.user_id, r.look), r.pid, r.xp, r.lessons, r.place, coalesce(r.user_id = auth.uid(), false)
  from r where r.place <= 100 or r.user_id = auth.uid() order by r.place
$$;

-- Первая тройка прошлой недели
create or replace function public.champions()
returns table (nick text, avatar text, look text, pid uuid, xp int, lessons int, place int, mine boolean)
language sql stable security definer set search_path = '' as $$
  with w as (select date_trunc('week', now())::date - 7 as d), t as (
    select g.user_id, g.lessons, g.updated_at, case when g.week = w.d then g.week_xp when g.last_week = w.d then g.last_xp else 0 end as xp
    from public.progress g cross join w left join public.controls c using (user_id)
    where not coalesce(c.blocked, false) and not coalesce(c.hidden, false) and coalesce(g.data->>'hide', '') <> 'on'
  )
  select coalesce(p.nick, ''), coalesce(p.avatar, ''), public.look_now(t.user_id, p.look), p.pid, t.xp, t.lessons, (row_number() over (order by t.xp desc, t.updated_at))::int, coalesce(t.user_id = auth.uid(), false)
  from t left join public.profiles p using (user_id) where t.xp > 0 order by t.xp desc, t.updated_at limit 3
$$;

-- Что ученику надо знать о себе: закрыт ли доступ, поправка очков, сообщения
create or replace function public.my_state() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'block', coalesce(c.blocked, false), 'adj', coalesce(c.adj, 0), 'coins', coalesce(c.coins, 0),
    'prize', case when c.prize <> '' and c.prize_till > now() then jsonb_build_object('p', c.prize, 'till', floor(extract(epoch from c.prize_till) * 1000)) end,
    'reset', coalesce(floor(extract(epoch from c.reset_at) * 1000), 0), 'kick', coalesce(floor(extract(epoch from c.kick_at) * 1000), 0),
    'mail', coalesce((select jsonb_agg(jsonb_build_object('at', floor(extract(epoch from i.at) * 1000), 'text', i.body) order by i.at)
                      from (select * from public.inbox where user_id = auth.uid() order by at desc limit 20) i), '[]'::jsonb))
  from (select auth.uid() as id) u left join public.controls c on c.user_id = u.id
$$;

drop function if exists public.admin_users();
create function public.admin_users()
returns table (id uuid, email text, nick text, avatar text, xp int, week_xp int, lessons int, data jsonb, created_at timestamptz, seen_at timestamptz, ctl jsonb)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return query
    select u.id, u.email::text, coalesce(p.nick, ''), coalesce(p.avatar, ''), greatest(coalesce(g.xp, 0) + coalesce(c.adj, 0), 0),
           case when g.week = date_trunc('week', now())::date then g.week_xp else 0 end,
           coalesce(g.lessons, 0), coalesce(g.data, '{}'::jsonb), u.created_at, greatest(p.seen_at, g.updated_at, u.last_sign_in_at),
           jsonb_build_object('block', coalesce(c.blocked, false), 'hide', coalesce(c.hidden, false), 'adj', coalesce(c.adj, 0), 'admin', a.user_id is not null, 'mute', coalesce(c.mute_till > now(), false), 'coins', coalesce(c.coins, 0),
             'prize', case when c.prize_till > now() then c.prize else '' end, 'till', floor(extract(epoch from c.prize_till) * 1000),
             'last', case when g.week = date_trunc('week', now())::date - 7 then g.week_xp when g.last_week = date_trunc('week', now())::date - 7 then g.last_xp else 0 end)
    from auth.users u left join public.profiles p on p.user_id = u.id left join public.progress g on g.user_id = u.id
      left join public.controls c on c.user_id = u.id left join public.admins a on a.user_id = u.id
    order by 10 desc nulls last limit 1000;
end $$;

-- Все действия админа над учеником. Каждое попадает в журнал.
drop function if exists public.admin_reset_profile(uuid);
create or replace function public.admin_act(kind text, target uuid, val text, note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if target = auth.uid() and kind in ('block', 'kick', 'admin', 'delete') then raise exception 'self'; end if;
  insert into public.controls (user_id) values (target) on conflict do nothing;
  case kind
    when 'block' then
      if exists (select 1 from public.admins where user_id = target) then raise exception 'admin'; end if;
      update public.controls set blocked = val::boolean where user_id = target;
    when 'hide'  then update public.controls set hidden = val::boolean where user_id = target;
    when 'mute'  then update public.controls set mute_till = case when val = 'true' then now() + interval '1 day' end where user_id = target;
    when 'adj'   then update public.controls set adj = adj + greatest(least(val::int, 100000), -100000) where user_id = target;
    when 'coins' then update public.controls set coins = greatest(least(coins::bigint + val::bigint, 100000000), -100000000)::int where user_id = target;
    -- приз действует ровно неделю, пустая строка забирает его
    when 'prize' then update public.controls set prize = val, prize_till = case when val <> '' then now() + interval '7 days' end where user_id = target;
    when 'reset' then
      update public.controls set reset_at = now(), adj = 0, coins = 0 where user_id = target;
      delete from public.progress where user_id = target;
    when 'name'  then update public.profiles set nick = '', avatar = '' where user_id = target;
    when 'mail'  then insert into public.inbox (user_id, body) values (target, left(val, 300));
    when 'kick'  then
      update public.controls set kick_at = now() where user_id = target;
      delete from auth.sessions where user_id = target;
    when 'admin' then
      if val::boolean then insert into public.admins values (target) on conflict do nothing; else delete from public.admins where user_id = target; end if;
    when 'delete' then
      if exists (select 1 from public.admins where user_id = target) then raise exception 'admin'; end if;
      delete from auth.users where id = target;
    else raise exception 'unknown';
  end case;
  insert into public.admin_log (who, text) values (auth.uid(), left(note, 300));
end $$;

create or replace function public.admin_save_site(new_data jsonb, note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  insert into public.site (id, data) values (1, new_data) on conflict (id) do update set data = excluded.data;
  insert into public.admin_log (who, text) values (auth.uid(), left(note, 300));
end $$;

create or replace function public.admin_log_list() returns table (at timestamptz, text text)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return query select l.at, l.text from public.admin_log l order by l.id desc limit 200;
end $$;

-- Кто и когда заходил за последние 30 дней: [номер, пришёл, был до]
create or replace function public.admin_visits() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return coalesce((select jsonb_agg(jsonb_build_array(v.user_id, floor(extract(epoch from v.started) * 1000), floor(extract(epoch from v.last) * 1000)) order by v.id)
    from public.visits v where v.last > now() - interval '30 days'), '[]'::jsonb);
end $$;

-- Пользователь удаляет свой аккаунт и все данные
create or replace function public.delete_me() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid()
$$;

-- Дневной лимит вопросов к AI. Вызывает только серверная функция ai.
create or replace function public.ai_take(uid uuid, lim int) returns boolean
language plpgsql security definer set search_path = '' as $$
declare ok boolean; s jsonb;
begin
  select data into s from public.site where id = 1;
  if s->>'ai' = 'false' and not exists (select 1 from public.admins where user_id = uid) then return false; end if;
  if exists (select 1 from public.controls where user_id = uid and blocked) then return false; end if;
  if jsonb_typeof(s->'aiLimit') = 'number' then lim := (s->>'aiLimit')::numeric::int; end if;
  insert into public.ai_usage as a (user_id, day, n) values (uid, current_date, 1)
  on conflict (user_id, day) do update set n = a.n + 1 where a.n < lim
  returning true into ok;
  return coalesce(ok, false);
end $$;

revoke execute on function public.is_admin(), public.leaderboard(boolean), public.my_state(), public.admin_users(), public.admin_act(text, uuid, text, text), public.admin_save_site(jsonb, text), public.admin_log_list(), public.delete_me(), public.ai_take(uuid, int), public.progress_guard() from public, anon, authenticated;
grant execute on function public.is_admin(), public.leaderboard(boolean), public.my_state(), public.admin_users(), public.admin_act(text, uuid, text, text), public.admin_save_site(jsonb, text), public.admin_log_list(), public.delete_me() to authenticated;
grant execute on function public.leaderboard(boolean) to anon;
revoke execute on function public.champions(), public.look_now(uuid, text) from public, anon, authenticated;
grant execute on function public.champions() to anon, authenticated;
revoke execute on function public.face(uuid, boolean), public.pid_user(uuid), public.chat_send(text, uuid, text, text, bigint), public.chat_list(text, uuid, bigint, bigint), public.chat_read(text, uuid, bigint), public.chat_home(), public.pulse(bigint), public.person(uuid), public.chat_delete(bigint), public.chat_block(uuid, boolean), public.chat_report(bigint), public.chat_reports(bigint) from public, anon, authenticated;
grant execute on function public.chat_send(text, uuid, text, text, bigint), public.chat_list(text, uuid, bigint, bigint), public.chat_read(text, uuid, bigint), public.chat_home(), public.pulse(bigint), public.person(uuid), public.chat_delete(bigint), public.chat_block(uuid, boolean), public.chat_report(bigint), public.chat_reports(bigint) to authenticated;
grant execute on function public.ai_take(uuid, int) to service_role;
revoke execute on function public.visit(), public.admin_visits(), public.chat_people(boolean) from public, anon, authenticated;
grant execute on function public.visit(), public.admin_visits(), public.chat_people(boolean) to authenticated;

-- ---------- КТО АДМИН ----------
-- 1) Сначала войди на сайт через Google. 2) Впиши свою почту вместо примера, убери два дефиса в начале строки и запусти её отдельно:
-- insert into public.admins select id from auth.users where email = 'you@example.com' on conflict do nothing;
