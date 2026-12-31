import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { demoArchive, blankArchive, type Archive } from '@/lib/archive';
const ArchiveContext = createContext<{archive:Archive;setArchive:React.Dispatch<React.SetStateAction<Archive>>;ready:boolean;reset:()=>void} | null>(null);
export function ArchiveProvider({children}:{children:ReactNode}) {
 const [archive,setArchive] = useState<Archive>(structuredClone(demoArchive));
 const [ready,setReady] = useState(false);
 useEffect(()=>setReady(true),[]);
 return <ArchiveContext.Provider value={{archive,setArchive,ready,reset:()=>setArchive(structuredClone(blankArchive))}}>{children}</ArchiveContext.Provider>;
}
export function useArchive(){const ctx=useContext(ArchiveContext);if(!ctx)throw new Error('Archive provider required');return ctx;}
