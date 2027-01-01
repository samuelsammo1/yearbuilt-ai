import { z } from 'zod';

export const profileSchema = z.object({
  display_name: z.string().trim().min(1, 'Enter a display name.').max(80),
  avatar_url: z.string().trim().max(2048).refine(value => {
    if (!value) return true;
    try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; } catch { return false; }
  }, 'Use an HTTPS avatar address without credentials.'),
  github_username: z.string().trim().max(39).refine(value => !value || /^[a-z\d]+(-[a-z\d]+)*$/i.test(value), 'Enter a GitHub username, not a URL.'),
  show_tips: z.boolean(),
  reduce_motion: z.boolean(),
}).strict();
export type ProfileInput = z.infer<typeof profileSchema>;
