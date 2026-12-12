import type { Finding, Item, Mark, Parameters, PlotBlock, Result } from '../core/types'

export function evaluate(items: Item[], p: Parameters): Result {
  const cap = Number(p.sheets)
  const findings: Finding[] = [], marks: Mark[] = [], blocks: PlotBlock[] = []
  let paper = 0, blanks = 0, signatures = 0, bad = 0
  for (const {id,name,values} of items) {
    const first = Number(values.first), pages = Number(values.pages), copies = Number(values.copies)
    if (![cap, first, pages, copies].every(n=>Number.isInteger(n) && n>=1) || cap>8 || pages>160) {
      bad++
      findings.push({id,title:name,value:'待修订',tone:'warn',detail:'需填写正整数，每帖最多 8 张，每册最多 160 页。'})
      continue
    }
    const count = Math.ceil(pages / (4*cap))
    const total = p.tail==='补齐整帖' ? count*cap : Math.ceil(pages/4)
    paper += total*copies
    blanks += (4*total-pages)*copies
    signatures += count*copies
    marks.push({label:name,value:total,group:`${copies} 份`})
    const page = (index:number) => index>=pages ? '白' : String(first+index)
    for (let section=0;section<count;section++) {
      const offset = section*4*cap
      const depth = Math.min(cap,total-section*cap)
      const pairs:string[] = []
      let empty = 0
      const preview = !blocks.length
      for (let i=0;i<depth;i++) {
        const a = offset+2*i, b = offset+4*depth-1-2*i
        const ids = p.binding==='右开' ? [a,b,b-1,a+1] : [b,a,a+1,b-1]
        const [fl,fr,bl,br] = ids.map(page)
        pairs.push(`第${i+1}张 正 ${fl} | ${fr}，背 ${bl} | ${br}`)
        empty += ids.filter(index=>index>=pages).length
        if (preview) ids.forEach((index,j)=>blocks.push({
          x:4+98*j+(j>1?20:0),y:4+32*i,width:94,height:28,label:page(index),
          tone:index>=pages?'warn':j<2?'good':'neutral',
        }))
      }
      findings.push({id:`${id}.${section}`,title:`${name} · 第 ${section+1} 帖`,value:`${depth} 张 / ${empty} 白`,
        tone:empty?'neutral':'good',detail:pairs.join('；')})
    }
  }
  return {
    headline:`${p.binding} · ${paper} 张对折纸`,
    summary:marks.length ? `${marks[0].label} 首帖示意从外往内排列，左两栏为正面，右两栏为背面。按印量汇总，另有 ${bad} 件待修订。` : '先录入有效册件再生成页对。',
    metrics:[{label:'实印帖数',value:String(signatures),detail:'各件帖数乘印量'},
      {label:'空白版位',value:`${blanks} 页`,detail:`${p.tail}，仅补册尾`},
      {label:'版位利用率',value:paper?`${(100-25*blanks/paper).toFixed(1)}%`:'—',detail:'按实际印量加权'}],
    findings,plot:{title:'首帖页对与各册单份用纸',unit:'张',marks,variant:'matrix',
      layout:blocks.length ? {width:416,height:blocks.length*8+4,blocks}:undefined},
  }
}
