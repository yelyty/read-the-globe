-- A reader's own rating of a book they read: one to five stars, or none yet.

alter table public.books
  add column if not exists rating smallint
    check (rating between 1 and 5);

-- The Shelf changes the rating on its own, outside save_book, so readers update their books' rows directly
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'books' and cmd in ('UPDATE', 'ALL')
  ) then
    create policy "Readers update their own books"
      on public.books for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);
  end if;
end $$;

-- A backup now carries each book's rating. restore_backup and import_books don't read it yet,
-- so a restored atlas comes back without ratings until they do.
