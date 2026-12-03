-- ATARSHELI-GH, applied 2026-12-03: WhatsApp on every new lead, and a private inbox.
alter table public.atar_leads add column notified_at timestamptz;
alter table public.atar_leads add column handled_at timestamptz;

create or replace function public.atar_leads_notify()
returns trigger language plpgsql security definer set search_path = public, extensions as $$
begin
  perform net.http_post(url := 'https://ktqmwpbzcnzkhjskqisy.supabase.co/functions/v1/atar-notify',
    headers := '{"Content-Type":"application/json"}'::jsonb, body := '{}'::jsonb);
  return new;
end $$;
create trigger atar_leads_after_insert after insert on public.atar_leads
for each row execute function public.atar_leads_notify();

-- Private inbox: the key lives only in Anat's link (#k=...); only its sha256 is stored.
create table public.atar_keys (key_hash text primary key, label text, created_at timestamptz not null default now());
alter table public.atar_keys enable row level security;

create or replace function public.atar_inbox(k text) returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not exists (select 1 from atar_keys where key_hash = encode(digest(coalesce(k,''), 'sha256'), 'hex')) then return jsonb_build_object('ok', false); end if;
  return jsonb_build_object('ok', true, 'leads', coalesce((select jsonb_agg(to_jsonb(l) order by l.id desc) from atar_leads l), '[]'::jsonb));
end $$;
create or replace function public.atar_mark(k text, lead_id bigint, handled boolean) returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not exists (select 1 from atar_keys where key_hash = encode(digest(coalesce(k,''), 'sha256'), 'hex')) then return jsonb_build_object('ok', false); end if;
  update atar_leads set handled_at = case when handled then now() else null end where id = lead_id;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.atar_inbox(text) from public;
revoke all on function public.atar_mark(text, bigint, boolean) from public;
grant execute on function public.atar_inbox(text) to anon, authenticated;
grant execute on function public.atar_mark(text, bigint, boolean) to anon, authenticated;
