-- 학습자 자신의 비어 있는 실습 프로젝트에서 한 번 실행합니다.
-- 본문은 브라우저에서 암호화하며, 비밀번호·암구호는 이 테이블에 넣지 않습니다.
begin;
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  ciphertext text not null check (char_length(ciphertext) between 24 and 6000),
  iv text not null check (char_length(iv) = 16),
  salt text not null check (char_length(salt) = 24),
  created_at timestamptz not null default now()
);
create index notes_owner_created_idx on public.notes(owner_id, created_at desc);
alter table public.notes enable row level security;
-- 자동 부여된 권한을 회수하고 필요한 CRUD만 돌려줍니다.
revoke all on table public.notes from public, anon, authenticated;
grant select, insert, update, delete on table public.notes to authenticated;
create policy notes_select_own on public.notes for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy notes_insert_own on public.notes for insert to authenticated
  with check ((select auth.uid()) = owner_id);
create policy notes_update_own on public.notes for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy notes_delete_own on public.notes for delete to authenticated
  using ((select auth.uid()) = owner_id);
commit;
