
ALTER FUNCTION public.set_updated_at() SET search_path = public;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_updated_at() FROM PUBLIC, anon, authenticated;

-- Restrict permissive INSERT policy: signed-in users can only insert applications tied to themselves or with null user_id
DROP POLICY "Anyone can submit" ON public.loan_applications;
CREATE POLICY "Anon can submit" ON public.loan_applications FOR INSERT TO anon WITH CHECK (user_id IS NULL);
CREATE POLICY "Users submit own" ON public.loan_applications FOR INSERT TO authenticated WITH CHECK (user_id IS NULL OR user_id = auth.uid());
