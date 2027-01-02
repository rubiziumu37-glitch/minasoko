import {scenes,DESK,LONG,michi,JUN,KAN,IPPO,ana,koe,judge1,judge1b,tips,stuck} from './plot.js?2'
import {box,paper,yoru,places,SETSUMEI} from './papers8.js?2'
import {mizuumi} from './mizuumi.js?1'
import {drawers} from '../five/plot.js?5'
import {none} from '../four/plot.js?6'
import {nidai,futatsu} from '../shiryo/okuri.js?2'
import * as deck from '../three/deck.js?6'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-eight-1',END=scenes.length-1
const yomu=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}}
const opened=()=>[...new Set([...['four-2','five-1','six-1','seven-1'].flatMap(k=>yomu('yunagi-'+k).open||[]),'kirikae2','tegami7'])]
const fresh=()=>({page:-1,oku:{},ima:'uta',aru:false,ippo:'',kime:'',ana:{},koe:{},open:opened(),hint:{},done:0,loud:false})
let st=fresh(),down=null,debounce=0,pick=null,nara=null,tab=9,till=0,kiku=''
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='',more='')=>'<button class="'+cl+'" data-act="'+act+'" '+more+'>'+txt+'</button>'
const ALT={25:'高台の町の、夕方の通り。両がわの店に、明かりがついている。通りの先に、湖の空',26:'音響堂の裏。のれんの奥に明かり。戸のわきに鈴と、腰かけに湯のみが二つ',28:'夜の資料館。緑の壁に、額に入った祭りの写真と、説明の紙。上から、小さな明かりが照らしている。窓の外は夜の湖。台の上に、録音機と手紙',29:SETSUMEI,30:'明かりを消した資料館。窓の外で、湖の底が、あたたかく光っている'}
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="'+(ALT[n]||'')+'" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
const mine=()=>scenes[st.page]?.desk||0
const shown=k=>!box[k][2]||st.open.includes(box[k][2])
const KURA='two three four five six seven eight'
const nagasu=(n,at)=>deck.play(n,['../eight/'+n],LONG[n],at,.7,st.loud)

// 机一　帰り道を、音で歩く
const bango=k=>KAN[JUN.indexOf(k)]
const obi=()=>st.aru?'<p class="michi5">歌、橋、縄、びん、つるべ、鈴。<br>明かりは、ここまでついた。次の一歩は？</p>':'<button class="kiku8" data-kiku aria-label="'+(kiku?'止める':'この音を聞く')+'">'+(kiku?'■':'▶')+'</button><p aria-live="polite"><b>'+bango(st.ima)+'</b>'+michi[st.ima].t+'</p>'
const ten=()=>st.aru?'<div class="ippo8">'+Object.entries(IPPO).map(([k,t])=>'<button data-ippo="'+k+'" aria-pressed="'+(st.ippo===k)+'">'+t+'</button>').join('')+'</div><div class="piece role"><div><strong>通ってよいと分かる、決め手</strong><button class="wide4" data-kimete>'+(box[st.kime]?.[0]||'資料を一つ')+'</button></div></div>':JUN.map(k=>'<button data-ima="'+k+'" aria-pressed="'+(k===st.ima)+'" aria-label="'+bango(k)+'。'+michi[k].t+'。'+(places[st.oku[k]]||'場所は、まだ')+'"><b>'+bango(k)+'</b><span>'+michi[k].t+'</span><em>'+(places[st.oku[k]]||'どこ？')+'</em></button>').join('')
const e8=()=>st.aru?yoru({aka:JUN.map(k=>michi[k].place),pins:JUN.map(k=>[michi[k].place,bango(k)])}):yoru({on:true,ima:st.oku[st.ima],pins:JUN.filter(k=>st.oku[k]).map(k=>[st.oku[k],bango(k)])})
const desk=()=>'<main class="desk '+KURA+'">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+(st.aru?'鈴の先の、次の一歩は？':'この音は、どこ？')+'</h2><p>'+(st.aru?'テープは、ここで切れている。':'聞こえた順に、六つの音を、町に置く。')+'</p></div><div class="board ban8'+(st.aru?' aru':'')+'"><div class="obi8" id="obi">'+obi()+'</div><div id="chizu">'+e8()+'</div><div class="ten8" id="ten">'+ten()+'</div></div><div class="tools4">'+button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn')+button('offer','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done>=1?button('solved','解決後へ','gold'):'')+'</div></section></main>'
const redo=()=>{save();if(!$('#obi'))return;$('#obi').innerHTML=obi();$('#ten').innerHTML=ten();if(!st.aru)$('#chizu svg').outerHTML=(d=>(d.innerHTML=e8(),d.querySelector('svg').outerHTML))(document.createElement('div'))}
const yame=()=>{if(kiku){kiku='';deck.stop();if($('#obi'))$('#obi').innerHTML=obi()}}
const C=()=>mine()===3?[koe,st.koe]:[ana,st.ana]

// 歩いた順に、明かりをつける。テープの時刻に合わせる
function tomosu(){
 const f=$('.tomoru');if(!f)return
 const t=deck.time()
 for(const k of JUN)if(t>=michi[k].at[0]+(k==='suzu'?.3:.8))f.querySelector('[data-hi="'+michi[k].place+'"]').classList.add('tsuita')
 if(t>=35){f.querySelector('[data-hi="ie"]').classList.add('tsuita')}
 if(t>=35.6)f.querySelector('.zen').classList.add('tsuita')
}

function draw(n){
 if(n<0||n>END)return n<0?cover():null
 const g=DESK.findIndex((d,i)=>n>d&&st.done<=i);if(g>=0)n=DESK[g]
 if(sheet.open)sheet.close()
 st.page=n;down=null;pick=null;kiku='';save()
 const s=scenes[n],T=s.tape,mae=s.heya&&$('.heya8 .bg')?.cloneNode(true)
 if(T){till=T[2];if(!(deck.playing===T[0]&&deck.time()>=T[1]-.3&&deck.time()<T[2]))nagasu(T[0],T[1])}else{till=0;deck.stop(0)}
 if(st.loud&&!T)deck.scene(s.end||s.umi||s.heya===3?'lake':'')
 if(s.desk>1){const [c,a]=C();game.innerHTML='<main class="desk '+KURA+(s.desk===3?' koe8':'')+'">'+art(s.desk===3?26:15)+bar()+matome(c,a,st.done>=s.desk,button('box','調査の箱','boxbtn')+(s.desk===2?button('shoko','書庫','boxbtn'):button('moichido','もう一度、聞く','boxbtn')))+'</main>'}
 else if(s.desk)game.innerHTML=desk()
 else if(s.umi){game.innerHTML='<main class="scene umi8 '+KURA+'"><div class="bg" id="umi"></div>'+bar()+'<footer><div class="speech"><strong>&nbsp;</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev','戻る')+button('next','終わりへ','next')+'</div></footer></main>';mizuumi($('#umi'))}
 else if(s.end)game.innerHTML='<main class="cover end owari8 '+KURA+'"><div class="bg" id="umi"></div><div class="ending">'+stamp+'<small>終章　お迎え　了</small><h2>水底の迷子放送</h2><p>地図に残らなかった町の暮らしを、<br>音で残す。</p><p class="kan8">完</p><div class="nara8">'+button('home','表紙へ','cta')+button('deskagain','机を見直す','line')+button('hajime','第一章へ','line')+'</div></div></main>',mizuumi($('#umi'),{hajime:1.25})
 else{
  const item=s.still?paper(s.still):'',full=s.art>22,he=s.heya?' heya8 h'+s.heya:''
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+(full?' ippai7':'')+he+' '+KURA+'">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+(s.name||'&nbsp;')+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'終わりへ':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 if(mae){mae.classList.add('mae8');$('.bg').after(mae);setTimeout(()=>mae.remove(),2600)}
 if(s.heya||s.umi)for(const k of ['h','v'])for(const i of [28,29,30])if(matchMedia('(orientation:'+(k==='v'?'portrait':'landscape')+')').matches)new Image().src='art/'+k+i+'.webp'
 window.scrollTo(0,0)
}
function cover(){
 last=st.page;deck.stop(0);deck.hush();st.page=-1;till=0;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2">お迎え</h1><p>同じ放送が、もう一度、流れた日。</p></div><div class="begin"><div>終章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>一〜七章の資料も使います。箱に入っています。　<a href="ch7.html">第七章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=(wide?'wide':'')+' five six seven eight';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>{yame();modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')}
function openBox(){
 yame()
 const keys=Object.keys(box).filter(k=>box[k][1]===tab&&shown(k))
 modal('調査の箱'+(pick?'　決め手を選ぶ':''),(nara?'<p class="picking">『'+box[nara][0]+'』と、ならべる資料を選ぶ</p>':'')+(pick?'<p class="picking">お店の中を、通ってもよいと分かる紙</p>':'')+
 '<div class="tabs4 tabs9">'+[9,1,2,3,4,5,7,8,6].map(n=>'<button data-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+(n===6?'書庫':n===9?'新しい':' 一二三四五 六七'[n]+'章')+'</button>').join('')+'</div><div class="files">'+keys.map(k=>'<button data-open="'+k+'" class="'+(pick&&st.kime===k?'in':'')+'">'+box[k][0]+'</button>').join('')+(tab===6?button('shoko','書庫の引き出しを開ける','more4'):'')+(pick||nara?'':button('nidai','もう一台で見る','more4 dai2'))+'</div>',true)
}
const inside=n=>Object.keys(box).filter(k=>box[k][2]&&(box[k][2]===n||box[k][2]===n+'7'))
function shoko(){
 yame()
 modal('書庫','<p class="ask4">小野寺「どなたの引き出しを、開けましょうか」</p><div class="hikis">'+drawers.map(n=>{const k=inside(n),o=st.open.includes(n);return '<button data-hiki="'+n+'" class="'+(o?'on':'')+'" aria-label="'+n+'の引き出し'+(o?'。開けた':'')+'"><b>'+n+'</b>'+(o?'<small>'+(k.length>1?k.length+'枚':k.length?box[k[0]][0]:'空')+'</small>':'')+'</button>'}).join('')+'</div>',true)
}
function hiku(n){
 for(const x of [n,...(n==='早瀬'?[]:[n+'7'])])if(!st.open.includes(x))st.open.push(x);save()
 const k=inside(n)
 if(!k.length)return say(none,button('shoko','書庫に戻る','gold')+button('close','机に戻る'))
 if(k.length===1)return openPaper(k[0],true)
 modal(n+'の引き出し','<div class="files">'+k.map(x=>'<button data-open="'+x+'">'+box[x][0]+'</button>').join('')+'</div><div class="answers">'+button('shoko','書庫に戻る')+'</div>',true)
}
function openPaper(k,hiki=false){
 if(nara&&nara!==k){const x=nara;nara=null;return modal(box[x][0]+'　と　'+box[k][0],futatsu(paper(x),paper(k))+'<div class="answers">'+button('box','箱に戻る')+button('close','机に戻る','gold')+'</div>',true)}
 nara=null;tab=box[k][1]
 modal(box[k][0],'<div class="leaf4">'+paper(k)+'</div><div class="answers">'+(k==='kirikae'?button('mekuru','前のページをめくる','line5'):'')+button('box',pick?'箱に戻る':'箱を見る')+(pick?'':button('narabe','もう一枚ならべる','','data-k="'+k+'"'))+(hiki||tab===6?button('shoko','書庫に戻る',pick?'':'gold'):'')+(pick?button('take','決め手にする','gold','data-k="'+k+'"'):'')+'</div>',true)
}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>終章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));st.open=opened();draw(0)}
function kikaseru(){if(kiku)return yame();kiku=st.ima;if(st.loud)deck.unlock();nagasu('michi',michi[kiku].at[0]);$('#obi').innerHTML=obi()}
function click(a,b){
 switch(a){
 case 'loudstart':return begin(true)
 case 'start':return begin(false)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':case 'solved':return draw(st.page+1)
 case 'prev':return draw(st.page-1)
 case 'home':return cover()
 case 'hajime':location.href='./';return
 case 'menu':yame();return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':{
  st.loud=!st.loud;save();$('.volume').outerHTML=volume();const s=scenes[st.page],n=kiku?'michi':s?.tape?.[0]
  if(n&&deck.playing){st.loud?deck.unlock():deck.hush();return nagasu(n,deck.time())}
  if(st.loud){deck.unlock();if(s?.end||s?.umi||s?.heya===3)deck.scene('lake')}else deck.hush();return}
 case 'close':pick=nara=null;sheet.close();return redo()
 case 'box':return openBox()
 case 'narabe':nara=b.dataset.k;return openBox()
 case 'nidai':return modal('もう一台で見る',nidai(8,0,st.open)+'<div class="answers">'+button('box','箱に戻る','gold')+'</div>',true)
 case 'shoko':return shoko()
 case 'mekuru':return openPaper('kirikae2')
 case 'moichido':return draw(DESK[2]-2)
 case 'take':st.kime=b.dataset.k;pick=null;sheet.close();return redo()
 case 'offer':{
  if(!st.aru){const r=judge1(st);if(r)return say(r);st.aru=true;draw(st.page);return say(['みお','「六つとも、合ってる。……私の、帰り道だ」'],button('close','次の一歩へ','gold'))}
  const r=judge1b(st);if(r)return say(r);st.done=Math.max(st.done,1);return draw(st.page+1)}
 case 'hint':case 'more':{const k=stuck(st);st.hint[k]=a==='more'?Math.min((st.hint[k]||1)+1,3):st.hint[k]||1;save();return say(tips[k][st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<3?button('more','もう少し聞く'):''))}
 case 'mato':{const [c,v]=C(),r=hantei(c,v);if(r)return say(mine()===3&&v.dare?['私','「……その人の声なら、『早瀬みおさん』とは、呼ばない気がする」']:mine()===3?['私','「まだ、空いている」']:r,button('close',mine()===3?'もう一度、考える':'机に戻る','gold'));st.done=Math.max(st.done,mine());return draw(st.page+1)}
 case 'mhint':case 'mmore':{const [c,v]=C(),k=nayami(c,v),t=c.tips[k],h=mine()+k;st.hint[h]=a==='mmore'?Math.min((st.hint[h]||1)+1,t.length):st.hint[h]||1;save();return say(t[st.hint[h]-1],button('close',mine()===3?'もう一度、考える':'机に戻る','gold')+(st.hint[h]<t.length?button('mmore','もう少し聞く'):''))}
 case 'deskagain':return draw(DESK[0])
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const p=e.target.closest('[data-place]')
 if(p&&mine()===1&&!st.aru){const i=st.ima;st.oku[i]=p.dataset.place;yame();const j=JUN.indexOf(i),n=[...JUN.slice(j+1),...JUN.slice(0,j)].find(k=>!st.oku[k]);if(n)st.ima=n;return redo()}
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if('kiku' in d)return kikaseru()
  if(d.ima){yame();st.ima=d.ima;redo();return $('[data-ima="'+d.ima+'"]')?.focus({preventScroll:true})}
  if(d.ippo){st.ippo=d.ippo;return redo()}
  if('kimete' in d){pick={};tab=9;return openBox()}
  if(d.ana){const [c,a]=C();pick={ana:d.ana};return modal('空らん',goban(c,d.ana,a[d.ana]))}
  if(d.goban){const [c,a]=C(),k=pick.ana;a[k]=d.goban;pick=null;save();sheet.close();$('#ana').innerHTML=bun(c,a);return $('[data-ana="'+k+'"]')?.focus({preventScroll:true})}
  if(d.hiki)return hiku(d.hiki)
  if(d.tab){tab=+d.tab;return openBox()}
  if(d.open)return openPaper(d.open)
  return d.act&&click(d.act,b)
 }
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk'))advance()
}
game.onclick=sheet.onclick=handle
sheet.addEventListener('close',()=>{if(!sheet.open){pick=nara=null;redo()}})
game.onkeydown=e=>{if(e.target.closest?.('[data-place]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();handle(e)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){yame();deck.hush();if(deck.playing)deck.stop()}})
game.onpointerdown=e=>{down=[e.clientX,e.clientY]}
game.onpointercancel=()=>down=null
game.onpointerup=e=>{
 if(!down||st.page<0||scenes[st.page].desk)return
 const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){debounce=Date.now()+300;dx>0?draw(st.page-1):advance()}
}
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.repeat||st.page<0||scenes[st.page].desk)return
 if(e.key==='ArrowLeft')draw(st.page-1)
 if(e.key==='ArrowRight')advance()
})
// テープの続きの場面へは、音が来たら、ひとりでに進む
setInterval(()=>{
 tomosu()
 if(kiku&&deck.playing&&deck.time()>=michi[kiku].at[1])return yame()
 if(!deck.playing||!scenes[st.page]?.tape||deck.time()<till)return
 const n=scenes[st.page+1]?.tape,T=scenes[st.page].tape
 if(n&&n[0]===T[0]&&n[1]===T[2]&&!sheet.open)draw(st.page+1);else deck.stop()
},100)
cover()
