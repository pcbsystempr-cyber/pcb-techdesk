-- Permite consultar una boleta por su número (PCB-AAAA-NNNNN) además del token.
-- Ejecutar en Supabase > SQL Editor.
create or replace function public.track_public_ticket(p_tracking_token text)
returns table(ticket_no text,status text,priority text,category text,room text,created_at timestamptz,updated_at timestamptz,resolution_summary text,assigned_name text)
language sql security definer stable set search_path=public,pg_temp as $$
  select t.ticket_no,t.status,t.priority,t.category,t.room,t.created_at,t.updated_at,
         case when t.status in ('resolved','closed') then t.resolution_summary else null end,
         p.full_name
  from public.tickets t left join public.profiles p on p.id=t.assigned_to
  where t.tracking_token::text=trim(p_tracking_token)
     or lower(t.ticket_no)=lower(trim(p_tracking_token))
  limit 1;
$$;

create or replace function public.submit_public_evaluation(p_tracking_token text,p_rating int,p_comments text,p_suggestions text)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
declare tid uuid;
begin
  if p_rating<1 or p_rating>5 then raise exception 'Calificación inválida.'; end if;
  select id into tid from public.tickets
  where (tracking_token::text=trim(p_tracking_token) or lower(ticket_no)=lower(trim(p_tracking_token)))
    and status in ('resolved','closed');
  if tid is null then raise exception 'La boleta no existe o aún no puede evaluarse.'; end if;
  insert into public.service_evaluations(ticket_id,rating,comments,suggestions)
  values(tid,p_rating,nullif(trim(p_comments),''),nullif(trim(p_suggestions),''))
  on conflict(ticket_id) do update set rating=excluded.rating,comments=excluded.comments,suggestions=excluded.suggestions,updated_at=now();
  return true;
end; $$;

grant execute on function public.track_public_ticket(text) to anon,authenticated;
grant execute on function public.submit_public_evaluation(text,int,text,text) to anon,authenticated;

-- Prueba: debe devolver una fila
-- select * from public.track_public_ticket('PCB-2026-00040');
