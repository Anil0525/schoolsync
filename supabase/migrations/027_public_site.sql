-- Batch 5a: public school website content and admission enquiries (safe to re-run).
-- Visitors (not logged in) can ONLY use the two functions at the bottom; the tables stay private.
create table if not exists ss_site_settings (
  school_id uuid primary key references ss_schools(id),
  published boolean not null default false,
  tagline text,
  about text,
  principal_name text,
  principal_message text,
  facilities text,                 -- one per line
  address text,
  phone text,
  email text,
  admissions_open boolean not null default true,
  admissions_note text,
  updated_at timestamptz not null default now()
);

create table if not exists ss_enquiries (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references ss_schools(id),
  child_name text not null,
  class_applying text not null,
  parent_name text not null,
  phone text not null,
  email text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','visited','admitted','closed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists ss_enquiries_idx on ss_enquiries(school_id, status, created_at desc);

alter table ss_site_settings enable row level security;
alter table ss_enquiries enable row level security;

drop policy if exists "read ss_site_settings" on ss_site_settings;
create policy "read ss_site_settings" on ss_site_settings for select
  using (school_id = ss_current_school_id() and ss_current_user_role()::text in ('admin','principal'));
drop policy if exists "admin write ss_site_settings" on ss_site_settings;
create policy "admin write ss_site_settings" on ss_site_settings for all
  using (school_id = ss_current_school_id() and ss_current_user_role()::text = 'admin')
  with check (school_id = ss_current_school_id() and ss_current_user_role()::text = 'admin');

drop policy if exists "read ss_enquiries" on ss_enquiries;
create policy "read ss_enquiries" on ss_enquiries for select
  using (school_id = ss_current_school_id() and ss_current_user_role()::text in ('admin','principal'));
drop policy if exists "update ss_enquiries" on ss_enquiries;
create policy "update ss_enquiries" on ss_enquiries for update
  using (school_id = ss_current_school_id() and ss_current_user_role()::text in ('admin','principal'))
  with check (school_id = ss_current_school_id() and ss_current_user_role()::text in ('admin','principal'));
drop policy if exists "delete ss_enquiries" on ss_enquiries;
create policy "delete ss_enquiries" on ss_enquiries for delete
  using (school_id = ss_current_school_id() and ss_current_user_role()::text = 'admin');

-- What the public website shows (only when the admin has published it)
create or replace function ss_public_site()
returns json
language sql stable security definer set search_path = public
as $$
  select json_build_object(
    'name', sc.name, 'tagline', s.tagline, 'about', s.about,
    'principal_name', s.principal_name, 'principal_message', s.principal_message,
    'facilities', s.facilities, 'address', s.address, 'phone', s.phone, 'email', s.email,
    'admissions_open', s.admissions_open, 'admissions_note', s.admissions_note,
    'classes', coalesce((select json_agg(c.name order by c.sort_order, c.name) from ss_classes c where c.school_id = s.school_id), '[]'::json)
  )
  from ss_site_settings s join ss_schools sc on sc.id = s.school_id
  where s.published
  order by s.updated_at desc
  limit 1
$$;
revoke all on function ss_public_site() from public;
grant execute on function ss_public_site() to anon, authenticated;

-- Admission form: validates, limits spam, stores the enquiry
create or replace function ss_submit_enquiry(p_child text, p_class text, p_parent text, p_phone text, p_email text, p_message text)
returns void
language plpgsql security definer set search_path = public
as $$
declare
  st ss_site_settings;
  digits text;
begin
  select * into st from ss_site_settings where published order by updated_at desc limit 1;
  if st.school_id is null then raise exception 'Admissions are not available right now'; end if;
  if not st.admissions_open then raise exception 'Admissions are closed right now'; end if;

  p_child := trim(coalesce(p_child, ''));  p_class := trim(coalesce(p_class, ''));
  p_parent := trim(coalesce(p_parent, '')); p_email := trim(coalesce(p_email, '')); p_message := trim(coalesce(p_message, ''));
  digits := regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g');
  -- +91 / 91 / 0 in front of an Indian mobile number are not part of the number
  if length(digits) = 12 and left(digits, 2) = '91' then digits := right(digits, 10);
  elsif length(digits) = 11 and left(digits, 1) = '0' then digits := right(digits, 10);
  end if;

  if length(p_child) < 2 or length(p_child) > 100 then raise exception 'Enter the child''s name'; end if;
  if length(p_class) < 1 or length(p_class) > 50 then raise exception 'Choose the class'; end if;
  if length(p_parent) < 2 or length(p_parent) > 100 then raise exception 'Enter the parent''s name'; end if;
  if digits !~ '^[6-9][0-9]{9}$' then raise exception 'Enter a valid 10 digit mobile number'; end if;
  if p_email <> '' and (length(p_email) > 150 or p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') then raise exception 'Enter a valid email or leave it empty'; end if;
  if length(p_message) > 1000 then raise exception 'Message is too long (1000 characters at most)'; end if;

  if (select count(*) from ss_enquiries where school_id = st.school_id and phone = digits and created_at > now() - interval '1 day') >= 3 then
    raise exception 'We already have your enquiries. The school will call you soon';
  end if;
  if (select count(*) from ss_enquiries where school_id = st.school_id and created_at > now() - interval '1 hour') >= 100 then
    raise exception 'Too many enquiries right now. Please try again in an hour';
  end if;

  insert into ss_enquiries (school_id, child_name, class_applying, parent_name, phone, email, message)
  values (st.school_id, p_child, p_class, p_parent, digits, nullif(p_email, ''), nullif(p_message, ''));
end $$;
revoke all on function ss_submit_enquiry(text, text, text, text, text, text) from public;
grant execute on function ss_submit_enquiry(text, text, text, text, text, text) to anon, authenticated;

notify pgrst, 'reload schema';
