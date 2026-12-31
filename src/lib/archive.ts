import { z } from 'zod';

export type Source = 'demo' | 'user' | 'github';
export type ProjectStatus = 'idea' | 'in_progress' | 'completed' | 'unverified';
export interface Project { id: string; name: string; description: string; role: string; status: ProjectStatus; technologies: string[]; source: Source; url: string; liveUrl: string; startDate: string; endDate: string; outcomes: string; mediaUrl: string }
export interface Milestone { id: string; title: string; description: string; date: string; category: 'learning' | 'project' | 'community' | 'career'; source: Source; url: string }
export interface Goal { id: string; title: string; category: string; targetDate: string; progress: number; source: Source }
export interface Archive { name: string; bio: string; year: 2026; projects: Project[]; milestones: Milestone[]; goals: Goal[]; lessons: string; story: string; isDemo: boolean }
export const blankArchive: Archive = { name: 'Your name', bio: 'Developer · building my next chapter', year: 2026, projects: [], milestones: [], goals: [], lessons: '', story: '', isDemo: false };
export const demoArchive: Archive = {
 name: 'Alex Morgan', bio: 'Full-stack developer · curious by default', year: 2026, isDemo: true, lessons: 'Small, consistent steps made complex projects manageable. Writing down what I learned helped me connect the dots.', story: '',
 projects: [
 { id: 'demo-p1', name: 'Orbit Notes', description: 'A calmer space for ideas. A markdown-first notes app built for developers.', role: 'Creator & full-stack developer', status: 'completed', technologies: ['React', 'TypeScript', 'Supabase'], source: 'demo', url: '', liveUrl: '', startDate: '2026-02-01', endDate: '2026-06-12', outcomes: 'Published a working personal prototype.', mediaUrl: '' },
 { id: 'demo-p2', name: 'Devfolio', description: 'An open-source portfolio starter that puts projects and their stories first.', role: 'Designer & developer', status: 'completed', technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'], source: 'demo', url: '', liveUrl: '', startDate: '2026-05-03', endDate: '2026-09-08', outcomes: 'Created a reusable starter for personal use.', mediaUrl: '' },
 { id: 'demo-p3', name: 'Component Lab', description: 'An experimental playground for accessible, thoughtful UI components.', role: 'Frontend developer', status: 'in_progress', technologies: ['React', 'Tailwind CSS', 'Storybook', 'Figma'], source: 'demo', url: '', liveUrl: '', startDate: '2026-08-01', endDate: '', outcomes: '', mediaUrl: '' }],
 milestones: [
 {id:'demo-m1',title:'Started a new chapter',description:'Set a personal intention to build with more consistency.',date:'2026-01-15',category:'career',source:'demo',url:''},
 {id:'demo-m2',title:'Shipped Orbit Notes',description:'Turned a side-project idea into a working prototype.',date:'2026-06-12',category:'project',source:'demo',url:''},
 {id:'demo-m3',title:'Explored accessible design',description:'Practiced keyboard-first interfaces in Component Lab.',date:'2026-08-20',category:'learning',source:'demo',url:''},
 {id:'demo-m4',title:'Released Devfolio',description:'Finished a reusable portfolio starter.',date:'2026-09-08',category:'project',source:'demo',url:''},
 {id:'demo-m5',title:'Shared the learning process',description:'Wrote a reflection about building small projects.',date:'2026-11-10',category:'community',source:'demo',url:''}],
 goals:[{id:'demo-g1',title:'Contribute to open source',category:'Community',targetDate:'2027-06-01',progress:0,source:'demo'},{id:'demo-g2',title:'Go deeper with AI',category:'Learning',targetDate:'2027-09-01',progress:0,source:'demo'},{id:'demo-g3',title:'Ship something meaningful',category:'Building',targetDate:'2027-12-01',progress:0,source:'demo'}]
};
export function archiveInsights(archive: Archive) {
 const tech = new Map<string, number>();
 for (const p of archive.projects) for (const t of new Set(p.technologies)) tech.set(t,(tech.get(t) ?? 0)+1);
 return { projects: archive.projects.length, milestones: archive.milestones.length, technologies: tech.size, goals: archive.goals.length, completed: archive.projects.filter(p=>p.status==='completed').length, inProgress: archive.projects.filter(p=>p.status==='in_progress').length, ideas: archive.projects.filter(p=>p.status==='idea').length, unverified: archive.projects.filter(p=>p.status==='unverified').length, tech: [...tech].sort((a,b)=>b[1]-a[1]) };
}
export function safeUrl(value: string) { try { const u = new URL(value); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch { return ''; } }
export function selectedFacts(archive: Archive, ids: string[]) { return { year: archive.year, projects: archive.projects.filter(p=>ids.includes(p.id)), milestones: archive.milestones.filter(m=>ids.includes(m.id)), lessons: archive.lessons }; }
export const storySchema = z.object({ narrative: z.string().max(16000), highlights: z.array(z.object({ text: z.string(), evidence_ids: z.array(z.string()) })), learning_patterns: z.array(z.string()), project_summaries: z.array(z.object({ project_id: z.string(), summary: z.string() })), suggested_goals: z.array(z.string()), missing_information: z.array(z.string()) });
export type Story = z.infer<typeof storySchema>;
export function sampleStory(archive: Archive, ids: string[]): Story {
 const facts = selectedFacts(archive,ids);
 return {narrative: `In ${archive.year}, this archive records ${facts.projects.length} selected project${facts.projects.length===1?'':'s'} and ${facts.milestones.length} selected milestone${facts.milestones.length===1?'':'s'}. ${facts.projects.length ? `The projects include ${facts.projects.map(p=>p.name).join(', ')}. ` : ''}${facts.lessons ? `A reflection from the archive: “${facts.lessons}”` : 'Add a lesson to give this story more personal context.'}`, highlights:facts.milestones.map(m=>({text:m.title,evidence_ids:[m.id]})), learning_patterns:[],project_summaries:facts.projects.map(p=>({project_id:p.id,summary:p.description || 'No description supplied.'})),suggested_goals:['Choose one skill to practice consistently in 2027.'],missing_information:['This is a deterministic preview, not a Gemini generation.','Impact metrics and independent verification have not been provided.']};
}
