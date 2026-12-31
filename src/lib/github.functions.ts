import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
const profileSchema=z.object({login:z.string(),name:z.string().nullable(),bio:z.string().nullable(),html_url:z.string().url(),public_repos:z.number()});
const repoSchema=z.object({id:z.number(),name:z.string(),description:z.string().nullable(),html_url:z.string().url(),language:z.string().nullable(),fork:z.boolean(),archived:z.boolean()});
export const importGithub=createServerFn({method:'POST'}).inputValidator((data)=>z.object({username:z.string().min(1).max(39).regex(/^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/)}).parse(data)).handler(async({data})=>{
 try {
  const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'YearBuilt-AI'};
  const profileResponse=await fetch(`https://api.github.com/users/${encodeURIComponent(data.username)}`,{headers});
  if(!profileResponse.ok){console.error('GitHub profile',profileResponse.status);return {ok:false as const,error:profileResponse.status===404?'That public GitHub profile was not found. Check the username.':profileResponse.status===403||profileResponse.status===429?'GitHub’s public API limit was reached. Try again after the limit resets.':'GitHub is unavailable. Please try again later.'};}
  const profile=profileSchema.parse(await profileResponse.json());
  const repositoryResponse=await fetch(`https://api.github.com/users/${encodeURIComponent(data.username)}/repos?per_page=100&sort=updated&type=owner`,{headers});
  if(!repositoryResponse.ok){console.error('GitHub repositories',repositoryResponse.status);return{ok:false as const,error:'GitHub could not load repositories. Its public API may be rate limited; try later.'};}
  const repositories=z.array(repoSchema).parse(await repositoryResponse.json());
  return{ok:true as const,profile,repositories,truncated:repositoryResponse.headers.get('link')?.includes('rel="next"')??false};
 }catch(error){console.error('GitHub import failed',error instanceof Error?error.message:'Unknown error');return{ok:false as const,error:'Unable to reach GitHub. Your archive has not changed. Please try again.'};}
});
