-- Allow decision = 'like' in addition to 'pass'
ALTER TABLE public.pet_decisions
  DROP CONSTRAINT IF EXISTS pet_decisions_decision_check;

ALTER TABLE public.pet_decisions
  ADD CONSTRAINT pet_decisions_decision_check
  CHECK (decision = ANY (ARRAY['pass'::text, 'like'::text]));
