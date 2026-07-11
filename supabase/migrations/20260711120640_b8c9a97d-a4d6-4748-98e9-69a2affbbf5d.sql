
CREATE POLICY "Anyone upload docs" ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'loan-documents');
CREATE POLICY "Admins read docs" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'loan-documents' AND public.has_role(auth.uid(), 'admin'));
