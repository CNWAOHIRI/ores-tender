// Ores Tech | Agent Services
import {tender} from './index.mjs'
const source='https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages?limit=5&stages=tender'
export async function screenRelease({id,tender:t},profile,asOf){
  if(!t||!/^\d+-\d{4}$/.test(id)) throw Error('Invalid release')
  const raw=t.tenderPeriod?.endDate
  const exact=typeof raw==='string'&&/T.*(Z|[+-]\d\d:\d\d)$/.test(raw)&&Number.isFinite(Date.parse(raw))
  const date=exact?new Date(raw).toISOString().replace('.000Z','Z'):raw||'unknown'
  const notice=['Deadline: '+date,t.description,t.eligibilityCriteria,t.suitability?.description].filter(x=>typeof x==='string').join('\n')
  return {id,title:t.title,rawDeadline:raw??null,status:t.status, ...await tender({notice,profile,asOf}),
    source:'https://www.find-tender.service.gov.uk/Notice/'+id}
}
export async function uk({profile,asOf}){
 const r=await fetch(source,{signal:AbortSignal.timeout(15000),redirect:'error'})
 if(!r.ok) throw Error('UK feed returned '+r.status)
 const data=await r.json()
 const notices=[]
 const skipped=[]
 for(const release of data.releases){
   try{notices.push(await screenRelease(release,profile,asOf))}
   catch{skipped.push(release.id)}
 }
 return {source,notices,skipped}
}
