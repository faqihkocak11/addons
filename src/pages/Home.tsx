import { Link } from 'react-router-dom'
import { ArrowRight, Blocks, Code2, Download, ShieldCheck, Sparkles } from 'lucide-react'
import { useEffect,useState } from 'react'
import type { Addon } from '../types'
import { getPublishedAddons } from '../lib/addons'
import AddonGrid from '../components/AddonGrid'
import { CATEGORIES } from '../types'
export default function Home(){
 const [addons,setAddons]=useState<Addon[]>([])
 useEffect(()=>{getPublishedAddons().then(setAddons).catch(console.error)},[])
 return <><section className="hero"><div className="hero-glow"/><div className="hero-content"><div className="eyebrow"><Sparkles size={15}/> THE BEDROCK ADDON COMMUNITY</div><h1>Build your world.<br/><span>Expand the possibilities.</span></h1><p>Discover, create and share Minecraft Bedrock addons made by the community.</p><div className="hero-actions"><Link className="btn btn-primary" to="/login"><Code2 size={18}/> Become a Developer</Link><Link className="btn btn-outline" to="/explore">Explore Addons <ArrowRight size={18}/></Link></div><div className="hero-stats"><div><strong>{addons.length}</strong><span>Published addons</span></div><div><strong>Community</strong><span>Made for players</span></div><div><strong>Bedrock</strong><span>Edition focused</span></div></div></div><div className="hero-visual"><div className="cube-scene"><div className="cube"><div className="cube-face front">A</div><div className="cube-face back"/><div className="cube-face right"/><div className="cube-face left"/><div className="cube-face top"/><div className="cube-face bottom"/></div></div><div className="floating-tag tag-one"><Blocks size={16}/> Addons marketplace</div><div className="floating-tag tag-two"><ShieldCheck size={16}/> Community uploads</div></div></section>
 <section className="section" id="categories"><div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT FAVORITE</span><h2>Explore categories</h2></div><Link className="text-link" to="/explore">All addons <ArrowRight size={16}/></Link></div><div className="category-grid">{CATEGORIES.map((c,i)=><Link to={`/explore?category=${encodeURIComponent(c)}`} className="category-tile" key={c}><span className="category-number">0{i+1}</span><strong>{c}</strong><span className="category-arrow">↗</span></Link>)}</div></section>
 <section className="section"><div className="section-heading"><div><span className="eyebrow">FRESH FROM THE COMMUNITY</span><h2>Latest addons</h2></div><Link className="text-link" to="/explore">Browse all <ArrowRight size={16}/></Link></div><AddonGrid addons={addons.slice(0,4)}/></section>
 <section className="developer-banner"><div><span className="eyebrow">HAVE SOMETHING TO SHARE?</span><h2>Your next creation belongs here.</h2><p>Publish your work, reach new players and track your downloads.</p></div><Link to="/login" className="btn btn-primary">Start publishing <ArrowRight size={18}/></Link></section>
 <footer className="footer"><Link to="/" className="brand"><span className="brand-icon"><Blocks/></span> ADDONS <b>FOR BEDROCK</b></Link><span>Built for the Minecraft Bedrock community.</span><span>Not affiliated with Mojang or Microsoft.</span></footer></>
}
