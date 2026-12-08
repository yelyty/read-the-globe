-- Beyond the map (imagined worlds) is for readers of fantasy; a reader can turn it off on the Account page.
-- On by default, so nothing changes for readers who already use it.

alter table public.profiles
  add column if not exists show_worlds boolean not null default true;
