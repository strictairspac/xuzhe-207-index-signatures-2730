import type { Field, Scenario } from '../core/types'
export const controls: Field[] = [
  {key:'sheets',label:'单帖上限',unit:'张',type:'number',min:1,max:8,step:1},
  {key:'binding',label:'翻阅方向',type:'select',options:['左开','右开']},
  {key:'tail',label:'末帖处理',type:'select',options:['最少张数','补齐整帖']},
]
export const scenarios: Scenario[] = [
  {name:'左开小刊',description:'四张一帖，末帖只补到四的倍数。',values:{sheets:4,binding:'左开',tail:'最少张数'}},
  {name:'右开薄帖',description:'镜像页对，每帖最多两张。',values:{sheets:2,binding:'右开',tail:'最少张数'}},
  {name:'定厚装订',description:'每帖固定四张，空余版位保留。',values:{sheets:4,binding:'左开',tail:'补齐整帖'}},
]
