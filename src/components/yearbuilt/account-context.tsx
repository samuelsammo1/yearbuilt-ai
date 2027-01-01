import { createContext, useContext } from 'react';
import type { User } from '@supabase/supabase-js';
export const AccountContext = createContext<{user: User | null; loading: boolean; error: string}>({user:null, loading:true, error:''});
export const useAccount = () => useContext(AccountContext);
