import { useEffect,useMemo,useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { getPublishedAddons } from '../lib/addons'
import type { Addon } from '../types'
import { CATEGORIES } from '../types'
import AddonGrid from '../components/AddonGrid'
export default function Explore(){
 const [all,setAll]=useState<Addon[]>([]),[search,setSearch]=useState(''),[category,setCategory]=useState('All'),[sort,setSort]=useState('newest'),[loading,setLoading]=useState(true)
 const [params]=useSearchParams()
 useEffect(()=>{if(params.get('category'))setCategory(params.get('category')!);getPublishedAddons().then(setAll).catch(console.error).finally(()=>setLoading(false))},[])
 const shown=useMemo(()=>all.filter(a=>(category==='All'||a.category===category)&&`${a.title} ${a.description} ${(a.tags||[]).join(' ')}`.toLowerCase().includes(search.toLowerCase())).sort((a,b)=>sort==='downloads'?b.downloads-a.downloads:new Date(b.created_at).getTime()-new Date(a.created_at).getTime()),[all,category,search,sort])
 return <main className="page-shell"><div className="page-heading"><span className="eyebrow">COMMUNITY LIBRARY</span><h1>Explore addons</h1><p>Find new ways to transform your Minecraft Bedrock experience.</p></div><div className="filter-bar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search addons, tags, creators..."/></div><div className="filter-select"><SlidersHorizontal size={16}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div><select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest first</option><option value="downloads">Most downloaded</option></select></div><p className="results-count">{loading?'Loading addons...':`${shown.length} addon${shown.length===1?'':'s'} found`}</p>{loading?<div className="loading-state">Loading community addons...</div>:<AddonGrid addons={shown}/>}</main>
}
