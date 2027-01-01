// 録音機。手前の声と奥の音を同時に回し、つまみで大きさを変える。
// iPhone では audio 要素の音量を変えられないので、Web Audio で混ぜる。音を出さない時も、時計だけは回す。
let ctx,run=0,nodes=[],gains=[],from=0,began=0,long=0
export let playing=null
// 押した時に呼ぶ。iPhone の消音モードでは Web Audio だけが消えるので、
// 「再生用の音」と知らせ、ふつうの audio 要素も一つ鳴らしておく（無音か、場面の音）。
const back=new Audio();back.setAttribute('playsinline','')
let want=''
export function unlock(){
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
 if(!want)scene('')
 else if(back.paused&&!back.ended)back.play().catch(()=>{})
}
export function scene(name){
 const f=name?'play/'+name+'.mp3':'play/three/mute.mp3'
 if(want===f&&!back.paused)return
 want=f;back.src=f;back.loop=!name;back.volume=name?.38:1;back.play().catch(()=>{})
}
export function hush(){want='';back.pause()}
// 音が出せる状態か。読みこみの失敗も見分ける。
export let failed=false
export const ready=()=>!!ctx&&ctx.state==='running'&&!failed
const cache={}
const load=f=>cache[f]??=fetch('play/three/'+f+'.mp3?5').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>new Promise((ok,ng)=>ctx.decodeAudioData(b,ok,ng))).then(b=>{failed=false;return b}).catch(()=>{failed=true;delete cache[f]})
const level=(i,k)=>i?1-.88*k:.22+1.28*k   // 0番が奥の音、1番が手前の声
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
 if(loud){unlock();scene('');bufs=await Promise.all(files.map(load));if(me!==run)return}
 long=length;playing=name;began=performance.now()
 bufs.forEach((b,i)=>{
  if(!b)return
  const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=level(i,k);n.connect(g).connect(ctx.destination)
  if(from<b.duration)n.start(0,from);nodes.push(n);gains[i]=g
 })
 gains=gains.filter(Boolean)
}
