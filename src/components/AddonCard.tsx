import { Download, Box } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Addon } from '../types'
import { publicImage } from '../lib/addons'
export default function AddonCard({addon}:{addon:Addon}){
 const image=publicImage(addon.thumbnail_path)
 return <article className="addon-card"><Link to={`/addon/${addon.id}`} className="addon-art">{image?<img src={image} alt={addon.title}/>:<div className="placeholder-art"><Box size={42}/></div>}<span className="category-pill">{addon.category}</span></Link>
 <div className="addon-info"><Link to={`/addon/${addon.id}`} className="addon-title">{addon.title}</Link><p className="muted">by {addon.profiles?.username||'Community developer'}</p><div className="addon-meta"><span><Download size={14}/> {addon.downloads||0}</span><span>{addon.minecraft_version||'Version not specified'}</span></div></div></article>
}
