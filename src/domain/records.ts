import type { Field, Item } from '../core/types'
export const fields: Field[] = [
  {key:'first',label:'起始页码',type:'number',min:1,max:9999,step:1},
  {key:'pages',label:'实页',type:'number',min:1,max:160,step:1,unit:'页'},
  {key:'copies',label:'印量',type:'number',min:1,max:5000,step:1,unit:'份'},
]
export const seedRecords: Item[] = [
  {id:'sp',name:'春信',group:'季刊',note:'含前言',values:{first:1,pages:19,copies:120}},
  {id:'su',name:'续页',group:'季刊',note:'另装一册',values:{first:21,pages:12,copies:120}},
  {id:'tr',name:'小径导读',group:'折读本',note:'校读样',values:{first:1,pages:7,copies:35}},
  {id:'ar',name:'廊下画录',group:'折读本',note:'含彩插',values:{first:1,pages:24,copies:45}},
  {id:'po',name:'短诗选编',group:'小辑',note:'承接卷首',values:{first:5,pages:13,copies:80}},
]
