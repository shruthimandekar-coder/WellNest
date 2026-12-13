alter table public.register
    add column patient_id uuid references auth.users (id) on delete set null;

create index register_patient_id_idx
    on public.register (patient_id);

grant select, update on table public.register to service_role;
