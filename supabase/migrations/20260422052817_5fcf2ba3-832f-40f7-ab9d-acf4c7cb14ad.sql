-- Properties table
CREATE TABLE public.properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  location TEXT NOT NULL,
  address TEXT DEFAULT '',
  price NUMERIC NOT NULL CHECK (price >= 0),
  type TEXT NOT NULL CHECK (type IN ('sale', 'rent')),
  beds INTEGER DEFAULT 0 CHECK (beds >= 0),
  baths INTEGER DEFAULT 0 CHECK (baths >= 0),
  sqft INTEGER DEFAULT 0 CHECK (sqft >= 0),
  images TEXT[] NOT NULL DEFAULT '{}',
  amenities TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT false,
  approved BOOLEAN NOT NULL DEFAULT false,
  tag TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_properties_owner ON public.properties(owner_id);
CREATE INDEX idx_properties_type ON public.properties(type);
CREATE INDEX idx_properties_approved ON public.properties(approved);

ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

-- Anyone (even logged-out) can view APPROVED properties
CREATE POLICY "Approved properties are public"
  ON public.properties FOR SELECT
  USING (approved = true);

-- Owners can view their own properties (approved or not)
CREATE POLICY "Owners view own properties"
  ON public.properties FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

-- Authenticated users can insert their own listings
CREATE POLICY "Users create own listings"
  ON public.properties FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = owner_id);

-- Owners can update their own listings
CREATE POLICY "Owners update own listings"
  ON public.properties FOR UPDATE
  TO authenticated
  USING (auth.uid() = owner_id);

-- Owners can delete their own listings
CREATE POLICY "Owners delete own listings"
  ON public.properties FOR DELETE
  TO authenticated
  USING (auth.uid() = owner_id);

-- Updated_at trigger
CREATE TRIGGER properties_set_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Public storage bucket for property images
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true);

-- Storage policies: anyone can view, authenticated users can upload to their own folder
CREATE POLICY "Property images publicly viewable"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'property-images');

CREATE POLICY "Users upload own property images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'property-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users update own property images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'property-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users delete own property images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'property-images'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );