alter table public.register
    add constraint register_full_name_format
        check (full_name ~ '^[[:alpha:] ]{3,60}$'),
    add constraint register_email_format
        check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
    add constraint register_phone_format
        check (phone ~ '^[6-9][0-9]{9}$'),
    add constraint register_access_token_format
        check (access_token ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$');

drop policy if exists "Allow anonymous health camp registration" on public.register;
create policy "Allow anonymous health camp registration"
    on public.register
    for insert
    to anon
    with check (status = 'Pending');

grant insert on table public.register to anon;
