-- Internal staff tasks can exist independently of a company or project.
-- Existing foreign keys, title/status/priority checks, RLS and grants are unchanged.
ALTER TABLE public.crm_tasks DROP CONSTRAINT IF EXISTS crm_tasks_check;
