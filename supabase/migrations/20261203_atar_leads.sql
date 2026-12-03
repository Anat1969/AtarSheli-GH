-- ATARSHELI-GH on cultura-GH (ktqmwpbzcnzkhjskqisy). Applied 2026-12-03.
-- Contact requests ("pain") and monthly-tool signups ("news"). No public read; writes only via atar_submit.
create table public.atar_leads (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('pain','news')),
  name text check (char_length(name) <= 120),
  email text not null check (char_length(email) between 5 and 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  audience text check (char_length(audience) <= 60),
  pain text check (char_length(pain) <= 2000),
  tool_ref text check (char_length(tool_ref) <= 120),
  created_at timestamptz not null default now()
);
alter table public.atar_leads enable row level security;

create or replace function public.atar_submit(p jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare k text := coalesce(p->>'kind','pain'); e text := lower(trim(p->>'email'));
begin
  if (select count(*) from atar_leads where email = e and created_at > now() - interval '1 hour') >= 5 then
    return jsonb_build_object('ok', false, 'error', 'too many');
  end if;
  insert into atar_leads(kind, name, email, audience, pain, tool_ref)
  values (k, nullif(trim(p->>'name'),''), e, nullif(p->>'audience',''), nullif(trim(p->>'pain'),''), nullif(p->>'tool_ref',''));
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.atar_submit(jsonb) from public;
grant execute on function public.atar_submit(jsonb) to anon, authenticated;
