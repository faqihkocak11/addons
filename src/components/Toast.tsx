import { createContext, useContext, useState, type ReactNode } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'
type Toast = {id:number;message:string;kind:'success'|'error'}
const Ctx=createContext<(message:string,kind?:Toast['kind'])=>void>(()=>{})
export function ToastProvider({children}:{children:ReactNode}) {
  const [items,setItems]=useState<Toast[]>([])
  const notify=(message:string,kind:Toast['kind']='success')=>{
    const id=Date.now()+Math.random();setItems(v=>[...v,{id,message,kind}]);window.setTimeout(()=>setItems(v=>v.filter(x=>x.id!==id)),4000)
  }
  return <Ctx.Provider value={notify}>{children}<div className="toasts">{items.map(t=><div className={`toast ${t.kind}`} key={t.id}>{t.kind==='success'?<CheckCircle2/>:<AlertCircle/>}<span>{t.message}</span><button onClick={()=>setItems(v=>v.filter(x=>x.id!==t.id))} aria-label="Close"><X size={16}/></button></div>)}</div></Ctx.Provider>
}
export const useToast=()=>useContext(Ctx)
