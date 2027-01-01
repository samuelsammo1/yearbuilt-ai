import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { blankArchive, type Archive } from '@/lib/archive';

const ArchiveContext = createContext<{archive:Archive;setArchive:React.Dispatch<React.SetStateAction<Archive>>;ready:boolean;reset:()=>void} | null>(null);

function storageKey(userId: string | null) {
  return `yearbuilt-archive-v1:${userId ? `user:${userId}` : 'guest'}`;
}

export function ArchiveProvider({children,userId=null}:{children:ReactNode;userId?:string|null}) {
 const [archive,setArchive] = useState<Archive>(()=>structuredClone(blankArchive));
 const [ready,setReady] = useState(false);

 useEffect(()=>{
   let restored: Archive = structuredClone(blankArchive);
   try {
     const raw = window.localStorage.getItem(storageKey(userId));
     if (raw) {
       const parsed = JSON.parse(raw) as Partial<Archive>;
       if (parsed && parsed.year === 2026 && Array.isArray(parsed.projects) && Array.isArray(parsed.milestones) && Array.isArray(parsed.goals)) {
         restored = {...blankArchive,...parsed,isDemo:false};
       }
     }
   } catch {
     // Keep the empty archive if local browser storage is unavailable or malformed.
   }
   setArchive(restored);
   setReady(true);
 },[userId]);

 useEffect(()=>{
   if (!ready) return;
   try {
     window.localStorage.setItem(storageKey(userId),JSON.stringify({...archive,isDemo:false}));
   } catch {
     // Storage may be disabled or full; the in-memory workspace remains usable.
   }
 },[archive,ready,userId]);

 const reset=()=>{
   const empty=structuredClone(blankArchive);
   setArchive(empty);
   try { window.localStorage.removeItem(storageKey(userId)); } catch { /* Ignore unavailable storage. */ }
 };
 return <ArchiveContext.Provider value={{archive,setArchive,ready,reset}}>{children}</ArchiveContext.Provider>;
}
export function useArchive(){const ctx=useContext(ArchiveContext);if(!ctx)throw new Error('Archive provider required');return ctx;}
