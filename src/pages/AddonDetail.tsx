import { useEffect,useState } from 'react'
import { useParams,Link } from 'react-router-dom'
import { Download,ArrowLeft,Package,Calendar,Tag } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { downloadAddon,publicImage } from '../lib/addons'
import { useToast } from '../components/Toast'
import type { Addon } from '../types'
import AddonGrid from '../components/AddonGrid'
export default function AddonDetail(){
 const {id}=useParams(),[addon,setAddon]=useState<Addon|null>(null),[related,setRelated]=useState<Addon[]>([]),[busy,setBusy]=useState(false),toast=useToast()
 useEffect(()=>{if(!id)return;supabase.from('addons').select('*, profiles(id,username,avatar_url,bio)').eq('id',id).eq('status','published').single().then(({data})=>{if(data){setAddon(data as Addon);supabase.from('addons').select('*, profiles(id,username,avatar_url,bio)').eq('status','published').eq('category',data.category).neq('id',id).limit(4).then(({data:d})=>setRelated((d||[]) as Addon[]))}})},[id])
 const getFile=async()=>{if(!addon)return;setBusy(true);try{await downloadAddon(addon)}catch(e){toast(e instanceof Error?e.message:'Download failed','error')}finally{setBusy(false)}}
 if(!addon)return <main className="page-shell"><div className="loading-state">Loading addon or addon not found...</div><Link to="/explore" className="text-link"><ArrowLeft size={16}/> Back to explore</Link></main>
 const image=publicImage(addon.thumbnail_path)
 return <main className="page-shell"><Link to="/explore" className="back-link"><ArrowLeft size={16}/> Back to addons</Link><section className="detail-layout"><div className="detail-image">{image?<img src={image} alt={addon.title}/>:<div className="placeholder-art"><Package size={70}/></div>}</div><div className="detail-content"><span className="category-pill static">{addon.category}</span><h1>{addon.title}</h1><p className="muted">Created by <strong>{addon.profiles?.username||'Community developer'}</strong></p><p className="detail-description">{addon.description}</p><div className="detail-facts"><span><Package size={16}/> Minecraft {addon.minecraft_version}</span><span><Download size={16}/> {addon.downloads} downloads</span><span><Calendar size={16}/> {new Date(addon.created_at).toLocaleDateString()}</span><span><Tag size={16}/> {addon.file_name}</span></div><button className="btn btn-primary download-btn" onClick={getFile} disabled={busy}><Download size={19}/>{busy?'Preparing download...':'Download addon'}</button><p className="muted small-text">File size: {(addon.file_size/1024/1024).toFixed(2)} MB</p></div></section>{addon.tags?.length>0&&<div className="tag-row">{addon.tags.map(t=><span key={t}>#{t}</span>)}</div>}<section className="section"><div className="section-heading"><h2>More like this</h2></div><AddonGrid addons={related}/></section></main>
}
