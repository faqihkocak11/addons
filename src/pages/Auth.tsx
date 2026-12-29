import { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useToast } from '../components/Toast'
import { Blocks,LoaderCircle } from 'lucide-react'
export default function Auth(){
 const [mode,setMode]=useState<'login'|'register'>('login'),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[username,setUsername]=useState(''),[busy,setBusy]=useState(false)
 const toast=useToast(),nav=useNavigate()
 const submit=async(e:React.FormEvent)=>{e.preventDefault();setBusy(true)
 try{
  if(mode==='register'){
   const {data,error}=await supabase.auth.signUp({email,password,options:{data:{username:username.trim()}}});if(error)throw error
   toast('Account created. Check your email if confirmation is enabled.');if(data.session)nav('/dashboard')
  }else{const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;nav('/dashboard')}
 }catch(err){toast(err instanceof Error?err.message:'Authentication failed','error')}finally{setBusy(false)}}
 return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><div className="auth-logo"><Blocks size={28}/></div><span className="eyebrow">DEVELOPER PORTAL</span><h1>{mode==='login'?'Welcome back':'Create your account'}</h1><p className="muted">{mode==='login'?'Log in to manage your addons.':'Join the community and publish your creations.'}</p>{mode==='register'&&<label>Username<input required minLength={3} maxLength={24} value={username} onChange={e=>setUsername(e.target.value)} placeholder="Your creator name"/></label>}<label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input required minLength={6} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters"/></label><button className="btn btn-primary full-btn" disabled={busy}>{busy?<LoaderCircle className="spin"/>:null}{mode==='login'?'Log in':'Create account'}</button><p className="auth-switch">{mode==='login'?"New to Addons For Bedrock?":"Already have an account?"} <button type="button" onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'Create account':'Log in'}</button></p><Link to="/" className="back-home">← Back to home</Link></form></main>
}
