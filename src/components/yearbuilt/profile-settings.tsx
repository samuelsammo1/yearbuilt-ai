import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useRouter } from '@tanstack/react-router';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { getProfile, updateProfile } from '@/lib/profile.functions';
import { profileSchema, type ProfileInput } from '@/lib/profile';
import { useAccount } from './account-context';

function GoogleMark() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>; }
export function ProfileSettings() {
  const {user, loading, error} = useAccount();
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const client = useQueryClient();
  const router = useRouter();
  const read = useServerFn(getProfile);
  const save = useServerFn(updateProfile);
  const key = ['private-profile', user?.id];
  const profile = useQuery({queryKey:key, queryFn:() => read(), enabled:!!user, retry:false});
  const mutation = useMutation({mutationFn:save, onSuccess:data => {client.setQueryData(key, data); setNotice('Your private profile is saved.');}});
  async function signIn(provider:'google'|'lovable') {
    setBusy(true); setNotice('');
    try { const result = await lovable.auth.signInWithOAuth(provider, {redirect_uri:window.location.origin + '/settings'}); if(result.error) setNotice('Sign-in could not be completed. Please try again.'); }
    catch {setNotice('Sign-in could not be completed. Please try again.');}
    finally {setBusy(false);}
  }
  async function signOut() {
    setBusy(true); setNotice('');
    try {await client.cancelQueries(); client.clear(); const result = await supabase.auth.signOut(); if(result.error) throw result.error; await router.navigate({to:'/settings', replace:true});}
    catch {setNotice('Sign-out could not be completed. Please try again.');}
    finally {setBusy(false);}
  }
  if(loading) return <section aria-label="Personal account" className="panel padded"><p role="status">Checking your account…</p></section>;
  return <section aria-label="Personal account" className="panel padded space-y-4"><h2 className="text-xl font-semibold">Your private account profile</h2><p>Only you can read or update these details. They are never copied into a public archive.</p>{error&&<p role="alert">{error}</p>}{!user ? <><p>Sign in to create and save your personal profile. Demo archive edits remain temporary.</p><div className="flex flex-wrap gap-3"><Button variant="outline" disabled={busy} onClick={()=>signIn('google')} style={{background:'#131314',border:'1px solid #8E918F',color:'#E3E3E3',fontWeight:500,fontSize:14,padding:'0 12px',gap:10,minWidth:220}}><GoogleMark/>Continue with Google</Button><Button variant="outline" disabled={busy} onClick={()=>signIn('lovable')} className="min-w-[220px]"><LovableMark className="size-[18px]"/>Continue with Lovable</Button></div></> : <>{profile.isPending ? <p role="status">Loading your private profile…</p> : profile.isError ? <div><p role="alert">Your profile could not be loaded.</p><Button variant="outline" onClick={()=>profile.refetch()}>Retry profile loading</Button></div> : profile.data ? <ProfileForm key={user.id} initial={profile.data} pending={mutation.isPending} onSave={data=>{setNotice('');mutation.mutate({data});}}/> : <p role="alert">Your account profile is unavailable. Please sign out and sign in again.</p>}{mutation.isError&&<p role="alert">Your profile could not be saved. Please try again.</p>}<Button variant="outline" disabled={busy||mutation.isPending} onClick={signOut}>Sign out</Button></>}{notice&&<p role="status">{notice}</p>}</section>;
}
function ProfileForm({initial,pending,onSave}:{initial:ProfileInput;pending:boolean;onSave:(data:ProfileInput)=>void}) {
 const [value,setValue]=useState(initial);
 const [error,setError]=useState('');
 return <form className="space-y-4" onSubmit={e=>{e.preventDefault();const parsed=profileSchema.safeParse(value);if(!parsed.success){setError(parsed.error.issues[0]?.message??'Check your profile details.');return;}setError('');onSave(parsed.data);}}>
 {!initial.display_name&&<p role="status">Your profile is empty. Add a display name to get started.</p>}
 <label className="block">Display name<input className="field block w-full rounded-md border border-input bg-background p-3" required maxLength={80} value={value.display_name} onChange={e=>setValue({...value,display_name:e.target.value})}/></label>
 <label className="block">Avatar HTTPS address (optional)<input className="field block w-full rounded-md border border-input bg-background p-3" type="url" maxLength={2048} placeholder="https://…" value={value.avatar_url} onChange={e=>setValue({...value,avatar_url:e.target.value})}/></label><p className="text-sm text-muted-foreground">Stored privately as an address. No avatar is fetched or published automatically.</p>
 <label className="block">GitHub username (optional)<input className="field block w-full rounded-md border border-input bg-background p-3" maxLength={39} value={value.github_username} onChange={e=>setValue({...value,github_username:e.target.value})}/></label>
 <label className="flex gap-2"><input type="checkbox" checked={value.show_tips} onChange={e=>setValue({...value,show_tips:e.target.checked})}/>Show profile guidance</label>
 <label className="flex gap-2"><input type="checkbox" checked={value.reduce_motion} onChange={e=>setValue({...value,reduce_motion:e.target.checked})}/>Prefer reduced motion</label>
 {value.show_tips&&<p className="text-sm text-muted-foreground">Public sharing is separate: review and approve snapshot fields before opting in. Saving a profile does not publish anything.</p>}
 {error&&<p role="alert">{error}</p>}<Button disabled={pending} type="submit">{pending?'Saving private profile…':'Save private profile'}</Button>
 </form>;
}
