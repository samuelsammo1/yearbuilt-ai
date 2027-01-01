CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 display_name text NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 80),
 avatar_url text NOT NULL DEFAULT '' CHECK (char_length(avatar_url) <= 2048 AND (avatar_url = '' OR avatar_url ~ '^https://[^[:space:]]+$')),
 github_username text NOT NULL DEFAULT '' CHECK (github_username = '' OR (char_length(github_username) <= 39 AND github_username ~ '^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$')),
 show_tips boolean NOT NULL DEFAULT true,
 reduce_motion boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.profiles FROM anon;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profile_owner_select ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()));
CREATE POLICY profile_owner_update ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.yearbuilt_updated_at();
CREATE FUNCTION public.yearbuilt_create_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN INSERT INTO public.profiles(id) VALUES (NEW.id) ON CONFLICT (id) DO NOTHING; RETURN NEW; END; $$;
REVOKE EXECUTE ON FUNCTION public.yearbuilt_create_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER yearbuilt_profile_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.yearbuilt_create_profile();
INSERT INTO public.profiles(id) SELECT id FROM auth.users ON CONFLICT (id) DO NOTHING;