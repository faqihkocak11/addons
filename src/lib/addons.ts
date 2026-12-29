import { supabase } from './supabase'
import type { Addon } from '../types'

export async function getPublishedAddons():Promise<Addon[]> {
  const {data,error} = await supabase.from('addons').select('*, profiles(id,username,avatar_url,bio)').eq('status','published').order('created_at',{ascending:false})
  if(error) throw error
  return (data??[]) as Addon[]
}
export async function getMyAddons(userId:string):Promise<Addon[]> {
  const {data,error} = await supabase.from('addons').select('*').eq('user_id',userId).order('created_at',{ascending:false})
  if(error) throw error
  return (data??[]) as Addon[]
}
export function publicImage(path:string|null) {
  if(!path) return ''
  return supabase.storage.from('addon-thumbnails').getPublicUrl(path).data.publicUrl
}
export async function downloadAddon(addon:Addon) {
  const {data,error} = await supabase.storage.from('addon-files').createSignedUrl(addon.file_path,60)
  if(error || !data?.signedUrl) throw error || new Error('Download URL unavailable')
  const {error:statError} = await supabase.rpc('record_addon_download',{target_addon:addon.id})
  if(statError) console.warn('Download counter could not be updated',statError.message)
  window.location.assign(data.signedUrl)
}
