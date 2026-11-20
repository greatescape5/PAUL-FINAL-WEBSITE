-- 0022_last_contacted_checkins_followups.sql
-- Broaden "last contacted" so accountability check-ins and completed follow-ups
-- count too. It's now the most recent of:
--   * a logged note or inbound website form submission
--   * a check-in whose date has arrived (completed, or done_on on/before today)
--   * a completed follow-up
-- so the People list reflects the most recent real touch with each person.

create or replace view v_contacts as
select
  c.*,
  s.name       as stage_name,
  s.color      as stage_color,
  s.sort_order as stage_order,
  greatest(
    (select max(a.created_at) from activities a
       where a.contact_id = c.id and a.kind in ('note', 'form_submission')),
    (select max(greatest(
         ci.completed_at,
         case when ci.done_on <= current_date then ci.done_on::timestamptz end
       ))
       from check_ins ci where ci.contact_id = c.id),
    (select max(f.created_at) from follow_ups f where f.contact_id = c.id)
  ) as last_contacted_at
from contacts c
left join stages s on s.id = c.stage_id
where c.archived_at is null and c.merged_into is null;
