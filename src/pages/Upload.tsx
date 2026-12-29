import { useEffect,useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import { UploadCloud,ImagePlus,LoaderCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import { CATEGORIES,type Addon } from '../types'
const MAX_FILE=100*1024*1024,MAX_IMAGE=5*1024*1024
export default function Upload(){
 const {id}=useParams(),edit=Boolean(id),{user}=useAuth(),nav=useNavigate(),toast=useToast()
 const [title,setTitle]=useState(''),[description,setDescription]=useState(''),[category,setCategory]=useState(CATEGORIES[0]),[version,setVersion]=useState('1.21+'),[tags,setTags]=useState(''),[status,setStatus]=useState<'draft'|'published'>('published'),[file,setFile]=useState<File|null>(null),[image,setImage]=useState<File|null>(null),[old,setOld]=useState<Addon|null>(null),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0)
 useEffect(()=>{if(edit&&id){supabase.from('addons').select('*').eq('id',id).single().then(({data,error})=>{if(error||!data){toast('Addon not found','error');nav('/dashboard');return}if(data.user_id!==user?.id){toast('You do not own this addon','error');nav('/dashboard');return}const a=data as Addon;setOld(a);setTitle(a.title);setDescription(a.description);setCategory(a.category);setVersion(a.minecraft_version);setTags((a.tags||[]).join(', '));setStatus(a.status)})}},[id,user])
 const submit=async(e:React.FormEvent)=>{e.preventDefault();if(!user)return;if(!edit&&!file){toast('Choose an addon file first','error');return}setBusy(true);setProgress(5)
 try{
  if(file&&(file.size>MAX_FILE||!/\.(mcaddon|mcpack|mcworld|zip)$/i.test(file.name)))throw new Error('Addon file must be .mcaddon, .mcpack, .mcworld or .zip and no larger than 100 MB.')
  if(image&&(image.size>MAX_IMAGE||!image.type.startsWith('image/')))throw new Error('Thumbnail must be an image no larger than 5 MB.')
  const addonId=id||crypto.randomUUID();let filePath=old?.file_path||'',thumbPath=old?.thumbnail_path||null
  if(file){filePath=`${user.id}/${addonId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;const {error}=await supabase.storage.from('addon-files').upload(filePath,file,{upsert:false,contentType:'application/octet-stream'});if(error)throw error}
  setProgress(55)
  if(image){thumbPath=`${user.id}/${addonId}/${Date.now()}-${image.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;const {error}=await supabase.storage.from('addon-thumbnails').upload(thumbPath,image,{upsert:false});if(error)throw error}
  setProgress(80)
  const payload={...(edit?{}:{id:addonId,user_id:user.id}),title:title.trim(),description:description.trim(),category,minecraft_version:version.trim(),tags:tags.split(',').map(x=>x.trim()).filter(Boolean),thumbnail_path:thumbPath,file_path:filePath,file_name:file?.name||old?.file_name,file_size:file?.size||old?.file_size,status}
  const {error}=await supabase.from('addons').upsert(payload);if(error)throw error
  setProgress(100);toast(edit?'Addon updated':'Addon uploaded successfully');nav('/dashboard')
 }catch(err){toast(err instanceof Error?err.message:'Upload failed','error')}finally{setBusy(false);setProgress(0)}
 }
 return <main className="page-shell narrow-shell"><div className="page-heading"><span className="eyebrow">CREATOR STUDIO</span><h1>{edit?'Edit addon':'Upload an addon'}</h1><p>Add the details players need before downloading your creation.</p></div><form className="upload-form" onSubmit={submit}><label>Addon title<input required maxLength={80} value={title} onChange={e=>setTitle(e.target.value)} placeholder="My amazing addon"/></label><label>Description<textarea required minLength={20} rows={6} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Describe what your addon does, its features and how to use it..."/></label><div className="form-two"><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></label><label>Minecraft compatibility<input required value={version} onChange={e=>setVersion(e.target.value)} placeholder="e.g. 1.21.50+"/></label></div><label>Tags <span className="muted">(comma separated)</span><input value={tags} onChange={e=>setTags(e.target.value)} placeholder="survival, mobs, utility"/></label><label className="file-drop"><UploadCloud size={25}/><strong>{file?file.name:old?.file_name||'Choose addon file'}</strong><span>.mcaddon, .mcpack, .mcworld or .zip · Max 100 MB</span><input type="file" accept=".mcaddon,.mcpack,.mcworld,.zip" onChange={e=>setFile(e.target.files?.[0]||null)} required={!edit}/></label><label className="file-drop"><ImagePlus size={25}/><strong>{image?image.name:'Choose thumbnail image'}</strong><span>PNG, JPG, WEBP · Max 5 MB</span><input type="file" accept="image/*" onChange={e=>setImage(e.target.files?.[0]||null)}/></label>{image&&<img className="image-preview" src={URL.createObjectURL(image)} alt="Thumbnail preview"/>}<label>Publishing status<select value={status} onChange={e=>setStatus(e.target.value as 'draft'|'published')}><option value="published">Publish now</option><option value="draft">Save as draft</option></select></label>{busy&&<div className="progress-track"><div style={{width:`${progress}%`}}/></div>}<button className="btn btn-primary full-btn" disabled={busy}>{busy?<LoaderCircle className="spin"/>:<UploadCloud size={18}/>} {edit?'Save changes':'Save addon'}</button></form></main>
}
