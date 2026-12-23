-- العملاق ترافيل: إشعارات الويب + العروض
create table if not exists public.push_subs (
  endpoint text primary key,
  p256dh text not null default '',
  auth text not null default '',
  ua text,
  created_at timestamptz not null default now(),
  last_ok_at timestamptz,
  fail_count int not null default 0
);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, authenticated;

create table if not exists public.push_log (
  id bigserial primary key,
  kind text not null default 'manual',
  title text,
  body text,
  sent int not null default 0,
  failed int not null default 0,
  removed int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.push_log enable row level security;
revoke all on public.push_log from anon, authenticated;

create table if not exists public.offers (
  id bigserial primary key,
  title text not null,
  body text not null default '',
  image_url text,
  link_url text,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.offers enable row level security;
revoke all on public.offers from anon, authenticated;
drop policy if exists offers_public_read on public.offers;
create policy offers_public_read on public.offers for select to anon, authenticated using (visible = true);

create or replace function public.push_subscribe(p_endpoint text, p_p256dh text, p_auth text, p_ua text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  if p_endpoint is null or length(p_endpoint) < 30 or p_endpoint not like 'https://%' then
    return jsonb_build_object('ok', false, 'error', 'bad_endpoint');
  end if;
  insert into public.push_subs(endpoint, p256dh, auth, ua)
  values (p_endpoint, coalesce(p_p256dh, ''), coalesce(p_auth, ''), left(coalesce(p_ua, ''), 200))
  on conflict (endpoint) do update
    set p256dh = excluded.p256dh, auth = excluded.auth, ua = excluded.ua, fail_count = 0;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.push_unsubscribe(p_endpoint text)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  delete from public.push_subs where endpoint = p_endpoint;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.push_is_admin(p_token text)
returns boolean language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  if p_token is null or length(p_token) < 6 then return false; end if;
  begin
    d := public.alamlaq_admin_data(p_token);
  exception when others then
    return false;
  end;
  return d is not null;
end $$;

grant execute on function public.push_subscribe(text, text, text, text) to anon, authenticated;
grant execute on function public.push_unsubscribe(text) to anon, authenticated;
grant execute on function public.push_is_admin(text) to anon, authenticated;

select 'schema-ok' as status;
