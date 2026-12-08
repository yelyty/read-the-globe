-- Next to read: an author country and a setting country (in place of one country_code + mark),
-- and a position the reader can change. Lower positions come first.

alter table public.next_reads
  add column if not exists author_country text,
  add column if not exists set_country text,
  -- a new item goes to the top: the later it's added, the lower its position
  add column if not exists position double precision not null
    default -extract(epoch from clock_timestamp());

-- carry over the one country each item had
update public.next_reads
set
  author_country = case when mark = 'author' then country_code end,
  set_country = case when mark = 'set' then country_code end
where country_code is not null;

-- keep today's order (newest first) for the items already saved
update public.next_reads as nr
set position = ranked.rn
from (
  select id, row_number() over (partition by user_id order by created_at desc) as rn
  from public.next_reads
) as ranked
where ranked.id = nr.id;

create index if not exists next_reads_user_position_idx
  on public.next_reads (user_id, position);

-- Edit and reorder update rows; until now the list only inserted and deleted them
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'next_reads' and cmd in ('UPDATE', 'ALL')
  ) then
    create policy "Readers update their own next reads"
      on public.next_reads for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end $$;

-- The app no longer reads or writes country_code and mark. Drop them once restore_backup
-- reads authorCountry, setCountry and position from a backup (and maps countryCode + mark
-- from older backups):
-- alter table public.next_reads drop column country_code, drop column mark;
