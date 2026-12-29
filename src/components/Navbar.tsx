import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Blocks, Menu, X, Upload, LayoutDashboard, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
export default function Navbar(){
 const {user,signOut}=useAuth(),[open,setOpen]=useState(false),nav=useNavigate()
 const leave=async()=>{await signOut();setOpen(false);nav('/')}
 return <header className="navbar"><div className="nav-inner"><Link to="/" className="brand"><span className="brand-icon"><Blocks/></span><span>ADDONS <b>FOR BEDROCK</b></span></Link>
 <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
 <nav className={open?'nav-links open':'nav-links'}><NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink><NavLink to="/explore" onClick={()=>setOpen(false)}>Explore</NavLink><a href="/#categories" onClick={()=>setOpen(false)}>Categories</a>
 {user?<><NavLink to="/dashboard" onClick={()=>setOpen(false)}><LayoutDashboard size={16}/> Dashboard</NavLink><NavLink to="/upload" onClick={()=>setOpen(false)}><Upload size={16}/> Upload</NavLink><button className="nav-logout" onClick={leave}><LogOut size={16}/> Logout</button></>:<NavLink className="nav-cta" to="/login" onClick={()=>setOpen(false)}>Developer Login</NavLink>}
 </nav></div></header>
}
