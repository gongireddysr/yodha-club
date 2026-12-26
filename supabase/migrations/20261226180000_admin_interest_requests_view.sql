-- Admin reading view. Source of truth is this migration file in code.
-- Existing customers + interest_signups tables are not recreated.
create or replace view public.admin_interest_requests as
select
  s.id as signup_id,
  c.id as customer_id,
  c.display_name,
  c.preferred_contact,
  c.instagram_username,
  c.email,
  c.whatsapp_number,
  s.character_id,
  s.size,
  s.status,
  s.source,
  s.created_at,
  s.updated_at
from public.interest_signups s
join public.customers c on c.id = s.customer_id;

revoke all on public.admin_interest_requests from anon, authenticated;
