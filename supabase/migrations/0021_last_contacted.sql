-- 0021_last_contacted.sql
-- Add a "last contacted" timestamp to v_contacts so the People list can show
-- how recently Paul has been in touch with each person. It's the most recent
-- of: a logged note, an inbound website form submission, or a completed
-- accountability check-in. (Status/rate changes don't count as contact.)

create or replace view v_contacts as
select
  c.*,
  s.name       as stage_name,
  s.color      as stage_color,
  s.sort_order as stage_order,
  greatest(
    (select max(a.created_at) from activities a
       where a.contact_id = c.id and a.kind in ('note', 'form_submission')),
    (select max(ci.completed_at) from check_ins ci
       where ci.contact_id = c.id and ci.completed_at is not null)
  ) as last_contacted_at
from contacts c
left join stages s on s.id = c.stage_id
where c.archived_at is null and c.merged_into is null;
