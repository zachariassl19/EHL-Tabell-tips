// The browser, API, admin report and dispatch use the same inclusive deadline.
export function valueOfPick(p) {
  const raw = p?.value
  return raw && typeof raw === 'object' ? raw.value : raw
}
export const answered = p => String(valueOfPick(p) ?? '').trim() !== ''
export function status(t, now, uid) {
  const rule = t.source_rule || {}
  if (t.status === 'settled' || t.actual_value != null) return 'settled'
  if (rule.group === 'easter' || rule.hidden || t.status === 'draft') return 'draft'
  if (t.opens_at && !(Date.parse(t.opens_at) <= now)) return 'future'
  const deadline = rule.deadline_overrides?.[uid] ?? t.deadline
  if (t.status !== 'open' || t.scheduleBlocked || (deadline && !(Date.parse(deadline) >= now))) return 'closed'
  return 'open'
}
export function missing(tasks, picks, now, uid) {
  const ids = new Set(picks.filter(answered).map(p => String(p.task_id)))
  return tasks.filter(t => status(t, now, uid) === 'open' && !ids.has(String(t.id)))
    .sort((a,b) => (Date.parse(a.deadline)||Infinity) - (Date.parse(b.deadline)||Infinity) || a.id-b.id)
}
export function validSeason(t,teams) {
  const order=t?.table_tip
  return Array.isArray(order) && order.length===teams.length && new Set(order).size===teams.length &&
    order.every(v=>teams.includes(v)) && teams.includes(t.positive_pick) &&
    ['coach_pick','points_pick','worst_pick'].every(k=>typeof t[k]==='string' && t[k].trim())
}
export function validNM(t,pairs) {
  const q=t?.quarter_winners,f=t?.finalists
  return Array.isArray(q)&&q.length===4&&new Set(q).size===4&&q.every((v,i)=>v&&pairs?.[i]?.includes(v))&&
    Array.isArray(f)&&f.length===2&&new Set(f).size===2&&f.every(v=>q.includes(v))&&f.includes(t.champion)&&
    !!(t.mvp_pick?.trim()&&t.playoff_points_pick?.trim())
}
export function nmReady(s,b,teams) {
  const pairs=b?.quarter_pairs
  return !!(s?.nm_unlock_at && Date.parse(s.nm_unlock_at)<Date.parse(s.nm_deadline) &&
    Array.isArray(pairs)&&pairs.length===4&&pairs.every(x=>Array.isArray(x)&&x.length===2)&&
    new Set(pairs.flat()).size===8&&pairs.flat().every(t=>teams.includes(t)))
}
export const nmResults = b => Boolean(b?.champion || b?.quarter_winners?.some(Boolean) || b?.finalists?.some(Boolean))
export function validAnswer(t,raw,teams) {
  if (typeof raw!=='string' && typeof raw!=='number') return false
  const v=String(raw)
  if(!v.trim()) return false
  if(t.kind==='team_choice')return teams.includes(v)
  const options=(t.options||[]).map(String)
  if(t.kind==='option_choice')return options.includes(v)
  if(!['number','position_number'].includes(t.kind)||!/^(0|[1-9]\d*)$/.test(v)||!Number.isSafeInteger(+v))return false
  return (!options.length||options.includes(v)) && +v>=(t.source_rule?.answer_min??(t.kind==='position_number'?1:0)) &&
    +v<=(t.source_rule?.answer_max??(t.kind==='position_number'?teams.length:150))
}
export function shownAnswer(x) {
  if(Array.isArray(x?.values)&&x.values.length)return x.values.map(shownAnswer).join(' / ')
  if(Array.isArray(x))return x.map(shownAnswer).join(' / ')
  if(x && typeof x==='object')return shownAnswer(x.name??x.value??'')
  return String(x??'')
}
export function localTime(iso) {
  if(!iso||!Number.isFinite(Date.parse(iso)))return ''
  const p=Object.fromEntries(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Oslo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(iso)).map(k=>[k.type,k.value]))
  return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute
}
export function osloIso(v) {
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v))throw Error('Velg dato og klokkeslett.')
  const candidates=[1,2].map(n=>new Date(v+':00+0'+n+':00').toISOString()).filter(iso=>localTime(iso)===v)
  if(candidates.length!==1)throw Error('Velg et entydig klokkeslett i norsk tid.')
  return candidates[0]
}
