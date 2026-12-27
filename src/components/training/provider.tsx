import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { initialData, parseData, type TrainingData } from '@/lib/training';
const KEY = 'awaken-pc:v1';
const Context = createContext<{data: TrainingData; ready: boolean; update: (fn: (d:TrainingData)=>TrainingData)=>void}>({data: initialData, ready:false, update:()=>{}});
export function TrainingProvider({children}:{children:ReactNode}) {
 const [data,setData] = useState<TrainingData>(initialData); const [ready,setReady] = useState(false);
 useEffect(()=>{ try {setData(parseData(localStorage.getItem(KEY)));} catch {toast.error('Local storage is unavailable. Changes will last only for this visit.');} setReady(true); },[]);
 const update = (fn:(d:TrainingData)=>TrainingData) => setData(prev=>{const next = fn(prev); try {localStorage.setItem(KEY, JSON.stringify(next));} catch {toast.error('Could not save on this device. Check your browser storage settings.');} return next;});
 return <Context.Provider value={{data,ready,update}}>{children}</Context.Provider>;
}
export const useTraining = () => useContext(Context);
