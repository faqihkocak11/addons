import { useEffect,useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus,Download,Package,ExternalLink,Trash2,Edit3 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getMyAddons } from '../lib/addons'
import { supabase } from '../lib/supabase'
import type { Addon } from '../types'
import { useToast } from '../components/Toast'
export default function Dashboard(){
 const {user}=useAuth(),[items,setItems]=useState<Addon[]>([]),[loading,setLoading]=useState(true),toast=useToast()
 const refresh=()=>user?getMyAddons(user.id).then(setItems).catch(e=>toast(e.message,'error')).finally(()=>setLoading(false)):undefined
 useEffect(()=>{refresh()},[user])
 const remove=async(a:Addon)=>{if(!confirm(`Delete "${a.title}"? This cannot be undone.`))return;try{await supabase.storage.from('addon-files').remove([a.file_path]);if(a.thumbnail_path)await supabase.storage.from('addon-thumbnails').remove([a.thumbnail_path]);const {error}=await supabase.from('addons').delete().eq('id',a.id);if(error)throw error;toast('Addon deleted');refresh()}catch(e){toast(e instanceof Error?e.message:'Delete failed','error')}}
 return <main className="page-shell"><div className="dashboard-top"><div><span className="eyebrow">CREATOR STUDIO</span><h1>Your dashboard</h1><p className="muted">Manage your published work and drafts.</p></div><Link to="/upload" className="btn btn-primary"><Plus size={18}/> Upload addon</Link></div><div className="stats-grid"><div className="stat-card"><Package/><span>Total addons</span><strong>{items.length}</strong></div><div className="stat-card"><Download/><span>Total downloads</span><strong>{items.reduce((n,a)=>n+(a.downloads||0),0)}</strong></div><div className="stat-card"><ExternalLink/><span>Published</span><strong>{items.filter(a=>a.status==='published').length}</strong></div></div><div className="section-heading dashboard-list-heading"><div><h2>My addons</h2><p className="muted">Your uploads, drafts and download stats.</p></div></div>{loading?<div className="loading-state">Loading your addons...</div>:!items.length?<div className="empty-state"><Package size={34}/><h3>Your creator journey starts here</h3><p>You haven't uploaded an addon yet.</p><Link to="/upload" className="btn btn-primary">Upload your first addon</Link></div>:<div className="manage-list">{items.map(a=><div className="manage-row" key={a.id}><div className="manage-thumb">{a.thumbnail_path?<img src={supabase.storage.from('addon-thumbnails').getPublicUrl(a.thumbnail_path).data.publicUrl}/>:<Package/>}</div><div className="manage-details"><strong>{a.title}</strong><span>{a.category} · {a.status} · {a.downloads} downloads</span></div><Link className="icon-action" title="Edit" to={`/edit/${a.id}`}><Edit3 size={17}/></Link><button className="icon-action danger" title="Delete" onClick={()=>remove(a)}><Trash2 size={17}/></button></div>)}</div>}</main>
}
