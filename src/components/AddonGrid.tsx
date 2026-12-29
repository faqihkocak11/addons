import type { Addon } from '../types'
import AddonCard from './AddonCard'
export default function AddonGrid({addons}:{addons:Addon[]}) {
 if(!addons.length)return <div className="empty-state"><div className="empty-icon">▧</div><h3>No addons found</h3><p>Try another search or check back later for new community uploads.</p></div>
 return <div className="addon-grid">{addons.map(a=><AddonCard key={a.id} addon={a}/>)}</div>
}
