export type Profile = { id:string; username:string; avatar_url:string|null; bio:string|null }
export type Addon = {
  id:string; user_id:string; title:string; description:string; category:string;
  minecraft_version:string; tags:string[]; thumbnail_path:string|null; file_path:string;
  file_name:string; file_size:number; downloads:number; status:'draft'|'published';
  created_at:string; profiles?:Profile
}
export const CATEGORIES = ['Adventure','Combat','Items','Mobs','Utility','World','Texture Pack','Other']
