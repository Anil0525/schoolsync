-- Batch 5b: photos for the public website (hero photo + gallery). Safe to re-run. Needs 027.
create table if not exists ss_site_photos (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references ss_schools(id),
  file_path text not null unique,
  caption text,
  is_hero boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists ss_site_photos_idx on ss_site_photos(school_id, created_at);
alter table ss_site_photos enable row level security;

drop policy if exists "read ss_site_photos" on ss_site_photos;
create policy "read ss_site_photos" on ss_site_photos for select
  using (school_id = ss_current_school_id() and ss_current_user_role()::text in ('admin','principal'));
drop policy if exists "admin write ss_site_photos" on ss_site_photos;
create policy "admin write ss_site_photos" on ss_site_photos for all
  using (school_id = ss_current_school_id() and ss_current_user_role()::text = 'admin')
  with check (school_id = ss_current_school_id() and ss_current_user_role()::text = 'admin');

-- public bucket: website photos are meant to be seen by everyone, 3 MB each, images only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('ss-site', 'ss-site', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

-- the storage API needs read access to find and delete files; the photos are public anyway
drop policy if exists "ss_site read photos" on storage.objects;
create policy "ss_site read photos" on storage.objects for select to authenticated, anon
  using (bucket_id = 'ss-site');
drop policy if exists "ss_site upload photos" on storage.objects;
create policy "ss_site upload photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'ss-site' and ss_current_user_role()::text = 'admin'
              and (storage.foldername(name))[1] = ss_current_school_id()::text);
drop policy if exists "ss_site delete photos" on storage.objects;
create policy "ss_site delete photos" on storage.objects for delete to authenticated
  using (bucket_id = 'ss-site' and ss_current_user_role()::text = 'admin'
         and (storage.foldername(name))[1] = ss_current_school_id()::text);

-- the public site now also returns the photos (hero first)
create or replace function ss_public_site()
returns json
language sql stable security definer set search_path = public
as $$
  select json_build_object(
    'name', sc.name, 'tagline', s.tagline, 'about', s.about,
    'principal_name', s.principal_name, 'principal_message', s.principal_message,
    'facilities', s.facilities, 'address', s.address, 'phone', s.phone, 'email', s.email,
    'admissions_open', s.admissions_open, 'admissions_note', s.admissions_note,
    'classes', coalesce((select json_agg(c.name order by c.sort_order, c.name) from ss_classes c where c.school_id = s.school_id), '[]'::json),
    'photos', coalesce((select json_agg(json_build_object('path', p.file_path, 'caption', p.caption, 'is_hero', p.is_hero) order by p.is_hero desc, p.created_at) from ss_site_photos p where p.school_id = s.school_id), '[]'::json)
  )
  from ss_site_settings s join ss_schools sc on sc.id = s.school_id
  where s.published
  order by s.updated_at desc
  limit 1
$$;
revoke all on function ss_public_site() from public;
grant execute on function ss_public_site() to anon, authenticated;

notify pgrst, 'reload schema';
