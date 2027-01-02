// 祭りのテープのつまみ。音ごとの mp3 を同時に回し、一つずつ入れたり切ったりする。
// 音を出さない時も、時計だけは回す。放送と下駄の音（soko）は、いつも入っている。
import {unlock as junbi} from '../three/deck.js?6'
import {oto,LONG} from './plot.js?1'
const F=[...Object.keys(oto),'soko'],cache={}
let ctx,run=0,now=[],gain={},from=0,began=0
export let playing=false,matsu=false
export const time=()=>playing?Math.min(LONG,from+(performance.now()-began)/1000):from
const load=f=>cache[f]??=fetch('play/seven/'+f+'.mp3?1').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>new Promise((ok,ng)=>ctx.decodeAudioData(b,ok,ng))).catch(()=>{delete cache[f];return null})
export function unlock(){
 junbi()
 if(!ctx){const A=window.AudioContext||window.webkitAudioContext;try{ctx=new A({sampleRate:32000})}catch{ctx=new A()}}
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
export function stop(at=time()){
 run++;from=at;playing=matsu=false
 for(const n of now)try{n.stop()}catch{}
 now=[];gain={}
}
export const set=(k,on)=>gain[k]?.gain.setTargetAtTime(on?1:0,ctx.currentTime,.03)
export async function play(at,on,loud){
 stop(at);const me=run;let b=[]
 if(loud){unlock();matsu=true;b=await Promise.all(F.map(load));if(me!==run)return;matsu=false}
 playing=true;began=performance.now()
 b.forEach((x,i)=>{
  if(!x)return
  const k=F[i],n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=x;g.gain.value=k==='soko'||on(k)?1:0;n.connect(g).connect(ctx.destination)
  if(from<x.duration)n.start(0,from);now.push(n);gain[k]=g
 })
}
