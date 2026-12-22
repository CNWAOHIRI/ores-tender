// Ores Tech | Agent Services
import {get} from 'node:https'
import {lookup} from 'node:dns/promises'
import ip from 'ipaddr.js'
import {reader} from './index.mjs'

export function checkURL(raw){
  const u=new URL(raw)
  if(u.protocol!=='https:'||u.port||u.username||u.password||!u.hostname.includes('.')||
    u.hostname.includes(':')||ip.isValid(u.hostname)) throw Error('Expected public HTTPS domain')
  return u
}
export function publicIP(addr){
  if(!ip.IPv4.isValid(addr)||ip.parse(addr).range()!=='unicast') throw Error('Nonpublic address')
  return addr
}
async function request(url,signal,remaining,io){
  const u=checkURL(url)
  const {address}=await io.lookup(u.hostname,{family:4})
  publicIP(address)
  // Pin the validated address while retaining the original TLS hostname.
  const res=await new Promise((resolve,reject)=>{
    io.get(u,{agent:false,family:4,signal,lookup:(_,opts,cb)=>cb(null,address,4),
      headers:{Accept:'text/html','User-Agent':'AgentServicesReader/0.2'}},resolve).on('error',reject)
  })
  if([301,302,303,307,308].includes(res.statusCode)){
    res.destroy()
    if(!remaining||!res.headers.location) throw Error('Invalid redirect')
    return request(new URL(res.headers.location,u),signal,remaining-1,io)
  }
  if(res.statusCode!==200||!/^text\/html\b/i.test(res.headers['content-type']||'')){
    res.destroy()
    throw Error('Expected HTML')
  }
  const chunks=[]
  let size=0
  for await(const part of res){
    size+=part.length
    if(size>1048576) throw Error('Page too large')
    chunks.push(part)
  }
  return {source:u.href,html:Buffer.concat(chunks).toString('utf8')}
}
export async function page(input,io={get,lookup}){
  if(input.url===undefined) return input
  if('html' in input) throw Error('Supply only one source')
  checkURL(input.url)
  try{return await request(input.url,AbortSignal.timeout(10000),3,io)}catch{throw Object.assign(Error('Page unavailable or refused'),{upstream:true})}
}
export async function read(input){
  const data=await page(input)
  return {...reader(data),source:data.source}
}
