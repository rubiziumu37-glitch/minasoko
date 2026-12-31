// 録音機。手前の声と奥の音を同時に回し、つまみで大きさを変える。
// iPhone では audio 要素の音量を変えられないので、Web Audio で混ぜる。音を出さない時も、時計だけは回す。
let ctx,run=0,nodes=[],gains=[],from=0,began=0,long=0
export let playing=null
const cache={}
const load=f=>cache[f]??=fetch('play/three/'+f+'.mp3?2').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(()=>{delete cache[f]})
const level=(i,k)=>i?1-.88*k:.1+1.4*k   // 0番が奥の音、1番が手前の声
export const time=()=>playing?Math.min(from+(performance.now()-began)/1000,long):from
export function knob(k){gains.forEach((g,i)=>g.gain.setTargetAtTime(level(i,k),ctx.currentTime,.04))}
export function stop(at=time()){
 run++;from=at;playing=null
 for(const n of nodes)try{n.stop()}catch{}
 nodes=[];gains=[]
}
export async function play(name,files,length,at,k,loud){
 stop(at);const me=run
 let bufs=[]
 if(loud){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();bufs=await Promise.all(files.map(load));if(me!==run)return}
 long=length;playing=name;began=performance.now()
 bufs.forEach((b,i)=>{
  if(!b)return
  const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=level(i,k);n.connect(g).connect(ctx.destination)
  if(from<b.duration)n.start(0,from);nodes.push(n);gains[i]=g
 })
 gains=gains.filter(Boolean)
}
