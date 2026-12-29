import { Navigate,Route,Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { ToastProvider } from './components/Toast'
import { useAuth } from './context/AuthContext'
import { isSupabaseConfigured } from './lib/supabase'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import AddonDetail from './pages/AddonDetail'
function Protected({children}:{children:React.ReactNode}){const {user,loading}=useAuth();if(loading)return <div className="loading-state">Checking session...</div>;return user?children:<Navigate to="/login" replace/>}
function SetupNotice(){return !isSupabaseConfigured?<div className="setup-notice">Supabase is not configured yet. Copy <code>.env.example</code> to <code>.env</code>, add your project URL and anon key, then restart the dev server.</div>:null}
export default function App(){return <ToastProvider><Navbar/><SetupNotice/><Routes><Route path="/" element={<Home/>}/><Route path="/explore" element={<Explore/>}/><Route path="/login" element={<Auth/>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="/upload" element={<Protected><Upload/></Protected>}/><Route path="/edit/:id" element={<Protected><Upload/></Protected>}/><Route path="/addon/:id" element={<AddonDetail/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></ToastProvider>}
