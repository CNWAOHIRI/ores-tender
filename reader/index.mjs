// Ores Tech | Agent Services
import {parseHTML} from 'linkedom'
import Turndown from 'turndown'

export function reader({html,source}) {
  if(typeof html!=='string'||!html.trim()) throw Error('Supply nonempty HTML')
  const {document:d}=parseHTML('<html><body>'+html+'</body></html>')
  const title=d.querySelector('title')?.textContent.trim() || ''
  d.querySelectorAll('head,title,script,style,svg,iframe,form,nav,footer,aside,noscript,template,[hidden],[aria-hidden=true],img,object').forEach(n=>n.remove())
  const root=d.querySelector('main')||(d.querySelectorAll('article').length===1?d.querySelector('article'):null)||d.body
  const links=new Set()
  for(const a of root.querySelectorAll('a[href]')){
    try{
      const u=new URL(a.getAttribute('href'),source)
      if(!['http:','https:'].includes(u.protocol)||u.username||u.password) throw Error()
      a.setAttribute('href',u.href)
      links.add(u.href)
    } catch {a.removeAttribute('href')}
  }
  const md=new Turndown({headingStyle:'atx'})
  md.addRule('table',{filter:'table',replacement(_,node){
    const rows=Array.from(node.querySelectorAll('tr'),tr=>Array.from(tr.querySelectorAll('th,td'),cell=>cell.textContent.trim().replace(/\s+/g,' ').replaceAll('|','&#124;')))
    if(!rows[0]?.length) return ''
    rows.splice(1,0,rows[0].map(()=> '---'))
    return '\n\n'+rows.map(row=>'| '+row.join(' | ')+' |').join('\n')+'\n\n'
  }})
  return {title,markdown:md.turndown(root.innerHTML),links:[...links]}
}
