import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { profileSchema } from './profile';

export const getProfile = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.from('profiles')
      .select('display_name, avatar_url, github_username, show_tips, reduce_motion')
      .eq('id', context.userId).maybeSingle();
    if (error) throw new Error('Your profile could not be loaded. Please try again.');
    return data;
  });
export const updateProfile = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => profileSchema.parse(input))
  .handler(async ({ context, data }) => {
    const { data: saved, error } = await context.supabase.from('profiles')
      .update(data).eq('id', context.userId)
      .select('display_name, avatar_url, github_username, show_tips, reduce_motion').single();
    if (error) throw new Error('Your profile could not be saved. Please try again.');
    return saved;
  });
