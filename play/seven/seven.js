import {scenes,DESK,ana,oto,LONG,ROKU,fudas,HITO,YAKU,kase,judge1,judge2,judge3a,judge3b,tips,stuck} from './plot.js?1'
import {drawers} from '../five/plot.js?5'
import {none} from '../four/plot.js?5'
import {box,paper,seven,obi,hoso,tate,TAPE} from './papers7.js?1'
import * as mix from './mixer.js?1'
import {nidai,futatsu} from '../shiryo/okuri.js?2'
import * as deck from '../three/deck.js?6'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-seven-1',END=scenes.length-1
// 六章までに開けた引き出しは、開いたまま始める
const yomu=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}}
const opened=()=>[...new Set([...['four-2','five-1','six-1'].flatMap(k=>yomu('yunagi-'+k).open||[]),'kirikae2'])]
const fresh=()=>({page:-1,tsu:Object.keys(oto),mita:{},tsunagu:'',kimete:'',why:{},aida:[],futa:false,yaku:{},ana:{},open:opened(),hint:{},done:0,loud:false})
let st=fresh(),down=null,debounce=0,pick=null,nara=null,tab=8,till=0,mae=0,kk=0,ato=0
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='',more='')=>'<button class="'+cl+'" data-act="'+act+'" '+more+'>'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="'+({23:'集会所の物置。放送の機械に向かう源一さんの背中。機械の前に立てかけた床屋の鏡に、手をつないで歩く二人が映っている',24:'同じ物置。だれもいない。台の上に、湯のみが三つ'}[n]||'')+'" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
const mine=()=>scenes[st.page]?.desk||0
const shown=k=>!box[k][2]||st.open.includes(box[k][2])
const KURA='two three four five six seven'

// 机一　七つの音のつまみ
const KEYS=Object.keys(oto),NAI='0'.repeat(100),on=k=>st.tsu.includes(k)
const kata=()=>'<button data-mawasu class="gold">'+(mix.matsu?'…':mix.playing?'■ 止める':'▶ 回す')+'</button><button data-hajime>はじめへ</button><button data-zenbu>'+(KEYS.every(on)?'全部、切る':'全部、入れる')+'</button>'
const ban=()=>'<div class="ban7" id="ban">'+hoso()+KEYS.map(k=>'<div class="oto7"><button class="tsu7" data-tsu="'+k+'" aria-pressed="'+on(k)+'"><i></i>'+oto[k].t+'</button><span id="obi-'+k+'">'+obi(k,st.mita[k]||NAI)+'</span></div>').join('')+tate(mix.time())+'</div>'
const rows1=()=>'<div class="tsukue7"><div>'+ban()+'<div class="kata7" id="kata">'+kata()+'</div></div><div class="kotae7"><p class="michi5">つまみを入れて回すと、聞いた所に帯が残る。<br>帯を押すと、そこから。</p><div class="jis ni7" role="group" aria-label="このテープは"><button data-tsunagu="yes" aria-pressed="'+(st.tsunagu==='yes')+'">つないである</button><button data-tsunagu="no" aria-pressed="'+(st.tsunagu==='no')+'">つないでいない</button></div><div class="piece role"><div><strong>決め手の音</strong><button class="wide4" data-kimete>'+(oto[st.kimete]?.t||'どの音？')+'</button></div></div></div></div>'
function kizamu(){                                            // 聞いた所に、帯を残す
 if(!mix.playing||mine()!==1)return
 const t=mix.time(),a=Math.floor(mae*2),b=Math.min(99,Math.floor(t*2))
 for(const k of st.tsu){const m=st.mita[k]||NAI;let n=m;for(let i=Math.max(0,a);i<=b;i++)if(n[i]==='0')n=n.slice(0,i)+'1'+n.slice(i+1);if(n!==m){st.mita[k]=n;const o=$('#obi-'+k);if(o)o.innerHTML=obi(k,n)}}
 mae=t;const h=$('#hari');if(h)h.style.left=t/LONG*100+'%'
 for(const k of KEYS)$('[data-tsu="'+k+'"]')?.classList.toggle('naru',on(k)&&oto[k].naru[b]==='1')
 if(t>=LONG)tomeru(0)
}
const katachi=()=>{const c=$('#kata');if(c)c.innerHTML=kata()}
function tomeru(at){mix.stop(at);save();katachi();document.querySelectorAll('.tsu7.naru').forEach(x=>x.classList.remove('naru'));const h=$('#hari');if(h)h.style.left=mix.time()/LONG*100+'%'}
async function mawasu(at){mae=at;const p=mix.play(at,on,st.loud);katachi();await p;mae=at;katachi()}

// 机二　だれが、どの音を止めた
const names=a=>(a||[]).map(k=>box[k][0]).join('、')
const rows2=()=>ROKU.map(k=>'<div class="piece kami2"><strong>'+oto[k].t+'</strong><span>'+obi(k)+'</span><button data-why="'+k+'">'+(names(st.why[k])||'だれの紙？')+'</button></div>').join('')
// 机三　ありえない二つと、三つの役
const rows3=()=>st.futa?'<div class="yomi7">'+seven.hoso()+'</div><div class="yaku7">'+Object.entries(YAKU).map(([k,t])=>'<div class="piece kami2"><strong>'+t+'</strong><button data-yaku="'+k+'">'+(HITO[st.yaku[k]]||'だれ？')+'</button></div>').join('')+'</div>':'<div class="fudas7">'+Object.entries(fudas).map(([k,t])=>'<button data-fuda="'+k+'" aria-pressed="'+st.aida.includes(k)+'">'+t+'</button>').join('')+'</div>'
const list=()=>[rows1,rows2,rows3][mine()-1]?.()||''
function desk(n){
 const b=n===3&&st.futa
 return '<main class="desk '+KURA+'">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+(b?'放送の言葉を、そのまま読む':['これも、つないだ声？','だれが、どの音を止めた？','いっしょには、ありえない二つ'][n-1])+'</h2><p>'+(b?'三つの役に、人を当てはめる。':['七つの音を、五時の前から後まで聞く。','書庫に、八月十七日の紙が増えている。音の名前は、どこにも書いていない。','八枚のうち、両方とも本当には、ならない二枚。'][n-1])+'</p></div>'+
 '<div class="board solo solo7"><div class="rows t'+n+(b?' futa':'')+'" id="rows">'+list()+'</div></div>'+
 '<div class="tools4">'+button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn')+button('offer','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done>=n?button('solved','解決後へ','gold'):'')+'</div></section></main>'
}
const redo=()=>{save();const r=$('#rows');if(!r)return;if(mine()===1&&$('#ban')){const t=document.createElement('div');t.innerHTML=list();r.querySelector('.kotae7').replaceWith(t.querySelector('.kotae7'));katachi();KEYS.forEach(k=>$('[data-tsu="'+k+'"]').setAttribute('aria-pressed',on(k)))}else r.innerHTML=list()}

// 机五　次へのボタンは出さない。カセットを、自分で裏返す
const kaseji=()=>['カセットを取り出す','カセットを裏返す','カセットを入れる','カセット'][kk]
const kasetto=()=>'<main class="scene exhibit '+KURA+' kase7">'+art(15)+bar()+'<div class="still"><figure class="rok7 k0" id="rok"><img src="play/seven/rokuonki.webp?1" alt="編みひもの付いた、小さな録音機" draggable="false"><div class="kubo7"><button data-kase aria-label="'+kaseji()+'"><span class="men7"><span>'+TAPE.omote()+'</span><span>'+TAPE.ura()+'</span></span></button></div><i class="futa7"></i></figure></div><footer><div class="speech"><strong>&nbsp;</strong><p id="kaseji" aria-live="polite">'+kase[0]+'</p></div><div class="controls mittsu7">'+button('prev','戻る')+button('box','調査の箱')+button('hint','二人に聞く')+'</div></footer></main>'
function sawaru(){
 if(kk>2)return
 kk++;$('#rok').className='rok7 k'+kk;$('#kaseji').textContent=kase[kk];$('[data-kase]').setAttribute('aria-label',kaseji())
 if(kk===3){st.done=Math.max(st.done,5);save();if(st.loud)deck.unlock();const p=st.page;ato=setTimeout(()=>{if(st.page===p)draw(p+1)},2200)}
}

function draw(n){
 if(n<0||n>END)return n<0?cover():null
 const g=DESK.findIndex((d,i)=>n>d&&st.done<=i);if(g>=0)n=DESK[g]
 if(sheet.open)sheet.close()
 clearTimeout(ato);mix.stop(0);st.page=n;down=null;pick=null;kk=0;save()
 const s=scenes[n],T=s.tape
 if(T){till=T[2];if(!(deck.playing===T[0]&&deck.time()>=T[1]-.3&&deck.time()<T[2]))deck.play(T[0],['../seven/'+T[0]],T[0]==='ura'?34:LONG,T[1],.7,st.loud)}else deck.stop(0)
 if(st.loud&&!T)deck.scene(s.end?'lake':'')
 if(s.desk===4)game.innerHTML='<main class="desk '+KURA+'">'+art(15)+bar()+matome(ana,st.ana,st.done>=4,button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn'))+'</main>'
 else if(s.desk===5)game.innerHTML=kasetto()
 else if(s.desk)game.innerHTML=desk(s.desk)
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第七章　五時まで　了</small><h2>「約束ね」から、<br>三十二年目の、<br>八月十七日。</h2><p>第七章　了</p>'+button('eight','終章へ','cta')+button('deskagain','机を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
  const item=s.still?paper(s.still):'',full=s.art>22
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+(full?' ippai7':'')+' '+KURA+'">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+(s.name||'&nbsp;')+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第七章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0)
}
function cover(){
 clearTimeout(ato);last=st.page;mix.stop(0);deck.stop(0);deck.hush();st.page=-1;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2 h5">五時まで</h1><p>祭りの日のテープが、一本、残っている。</p></div><div class="begin"><div>第七章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>一〜六章の資料も使います。箱に入っています。　<a href="ch6.html">第六章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=(wide?'wide':'')+' five six seven';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close',mine()===5?'録音機に戻る':'机に戻る','gold'))=>{if(mix.playing)tomeru();modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')}
function openBox(){
 if(mix.playing)tomeru()
 const keys=Object.keys(box).filter(k=>box[k][1]===tab&&shown(k)),c=pick?.id?st.why[pick.id]||[]:[]
 modal('調査の箱'+(pick?'　紙を選ぶ':''),(nara?'<p class="picking">『'+box[nara][0]+'』と、ならべる資料を選ぶ</p>':'')+(pick?'<p class="picking">『'+pick.title+'』を、止めた人の紙</p>':'')+
 '<div class="tabs4 tabs8">'+[8,1,2,3,4,5,7,6].map(n=>'<button data-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+(n===6?'書庫':n===8?'新しい':' 一二三四五 六'[n]+'章')+'</button>').join('')+'</div><div class="files">'+keys.map(k=>'<button data-open="'+k+'" class="'+(c.includes(k)?'in':'')+'">'+box[k][0]+'</button>').join('')+(tab===6||tab===8&&st.done?button('shoko','書庫の引き出しを開ける','more4'):'')+(pick||nara?'':button('nidai','もう一台で見る','more4 dai2'))+'</div>',true)
}
const inside=n=>Object.keys(box).filter(k=>box[k][2]&&(box[k][2]===n||box[k][2]===n+'7'&&st.open.includes(n+'7')))
const shinki=n=>st.done>0&&n!=='早瀬'&&!st.open.includes(n+'7')
function shoko(){
 if(mix.playing)tomeru()
 modal('書庫','<p class="ask4">小野寺「どなたの引き出しを、開けましょうか」</p><div class="hikis">'+drawers.map(n=>{const k=inside(n),o=st.open.includes(n);return '<button data-hiki="'+n+'" class="'+(o?'on':'')+(shinki(n)?' shin7':'')+'" aria-label="'+n+'の引き出し'+(shinki(n)?'。新しい紙がある':o?'。開けた':'')+'"><b>'+n+'</b>'+(shinki(n)?'<small>新しい紙</small>':o?'<small>'+(k.length>1?k.length+'枚':k.length?box[k[0]][0]:'空')+'</small>':'')+'</button>'}).join('')+'</div>',true)
}
function hiku(n){
 const s=shinki(n);for(const x of [n,...(s?[n+'7']:[])])if(!st.open.includes(x))st.open.push(x);save()
 const k=inside(n)
 if(!k.length)return say(none,button('shoko','書庫に戻る','gold')+button('close','机に戻る'))
 if(s)return openPaper(k.find(x=>box[x][2]===n+'7'),true)
 if(k.length===1)return openPaper(k[0],true)
 modal(n+'の引き出し','<div class="files">'+k.map(x=>'<button data-open="'+x+'">'+box[x][0]+'</button>').join('')+'</div><div class="answers">'+button('shoko','書庫に戻る')+'</div>',true)
}
function openPaper(k,hiki=false){
 if(nara&&nara!==k){const x=nara;nara=null;return modal(box[x][0]+'　と　'+box[k][0],futatsu(paper(x),paper(k))+'<div class="answers">'+button('box','箱に戻る')+button('close','机に戻る','gold')+'</div>',true)}
 nara=null;tab=box[k][1]
 if(k==='kirikae2'&&!st.open.includes(k)){st.open.push(k);save()}
 const o=pick?.id&&(st.why[pick.id]||[]).includes(k)
 modal(box[k][0],'<div class="leaf4">'+paper(k)+'</div><div class="answers">'+(k==='kirikae'?button('mekuru','前のページをめくる','line5'):'')+button('box',pick?'箱に戻る':'箱を見る')+(pick?'':button('narabe','もう一枚ならべる','','data-k="'+k+'"'))+(hiki||tab===6?button('shoko','書庫に戻る',pick?'':'gold'):'')+(pick?button('take',o?'この紙を外す':'この紙にする','gold','data-k="'+k+'"'):'')+'</div>',true)
}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>第七章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));st.open=opened();draw(0)}
function click(a,b){
 switch(a){
 case 'loudstart':return begin(true)
 case 'start':return begin(false)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':case 'solved':return draw(st.page+1)
 case 'prev':return draw(st.page-1)
 case 'home':return cover()
 case 'menu':if(mix.playing)tomeru();return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':{
  st.loud=!st.loud;save();$('.volume').outerHTML=volume();const T=scenes[st.page]?.tape
  if(mix.playing)return mawasu(mix.time())
  if(T){st.loud?deck.unlock():deck.hush();return deck.play(T[0],['../seven/'+T[0]],T[0]==='ura'?34:LONG,deck.time(),.7,st.loud)}
  if(st.loud){deck.unlock();if(scenes[st.page]?.end)deck.scene('lake')}else deck.hush();return}
 case 'close':pick=nara=null;sheet.close();return redo()
 case 'box':return openBox()
 case 'narabe':nara=b.dataset.k;return openBox()
 case 'nidai':return modal('もう一台で見る',nidai(7,st.done?1:0,st.open)+'<div class="answers">'+button('box','箱に戻る','gold')+'</div>',true)
 case 'shoko':return shoko()
 case 'mekuru':return openPaper('kirikae2')
 case 'take':{const k=b.dataset.k,i=pick.id;st.why[i]=st.why[i]?.includes(k)?[]:[k];pick=null;sheet.close();return redo()}
 case 'offer':{
  const n=mine();if(n===3&&!st.futa){const r=judge3a(st);if(r)return say(r);st.futa=true;draw(st.page);return say(['私','「迷子になる前に、迷子のお知らせは録れない。手をつないでいたなら、迷子でもない。……みおさんは、迷子じゃなかった。<br>では、この放送は、何だったんだろう」'],button('close','放送の言葉を読む','gold'))}
  const r=[judge1,judge2,judge3b][n-1](st);if(r)return say(r);st.done=Math.max(st.done,n);if(n===3&&!st.open.includes('tegami7'))st.open.push('tegami7');return draw(st.page+1)}
 case 'hint':case 'more':{const k=stuck(st,mine());st.hint[k]=a==='more'?Math.min((st.hint[k]||1)+1,3):st.hint[k]||1;save();return say(tips[k][st.hint[k]-1],button('close',k==='ura'?'録音機に戻る':'机に戻る','gold')+(st.hint[k]<3?button('more','もう少し聞く'):''))}
 case 'mato':{const r=hantei(ana,st.ana);if(r)return say(r);st.done=Math.max(st.done,4);return draw(st.page+1)}
 case 'mhint':case 'mmore':{const k=nayami(ana,st.ana),t=ana.tips[k];st.hint[k]=a==='mmore'?Math.min((st.hint[k]||1)+1,t.length):st.hint[k]||1;save();return say(t[st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<t.length?button('mmore','もう少し聞く'):''))}
 case 'eight':location.href='ch8.html';return
 case 'deskagain':return draw(DESK[0])
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const w=e.target.closest('.ban7 .tate7');if(w&&mine()===1){const r=w.getBoundingClientRect(),t=Math.max(0,Math.min(LONG-.5,(e.clientX-r.x)/r.width*LONG));return mawasu(t)}
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if(d.tsu){const k=d.tsu;st.tsu=on(k)?st.tsu.filter(x=>x!==k):[...st.tsu,k];mix.set(k,on(k));b.setAttribute('aria-pressed',on(k));save();return katachi()}
  if('mawasu' in d)return mix.playing||mix.matsu?tomeru():mawasu(mix.time())
  if('hajime' in d)return mix.playing?mawasu(0):tomeru(0)
  if('zenbu' in d){st.tsu=KEYS.every(on)?[]:[...KEYS];KEYS.forEach(k=>mix.set(k,on(k)));return redo()}
  if(d.tsunagu){st.tsunagu=d.tsunagu;return redo()}
  if('kimete' in d){if(mix.playing)tomeru();return modal('決め手の音','<div class="files">'+KEYS.map(k=>'<button data-kime="'+k+'" class="'+(k===st.kimete?'in':'')+'">'+oto[k].t+'</button>').join('')+'</div>')}
  if(d.kime){st.kimete=d.kime;sheet.close();return redo()}
  if(d.why){pick={id:d.why,title:oto[d.why].t};tab=8;return openBox()}
  if(d.fuda){const k=d.fuda,i=st.aida.indexOf(k);if(i>=0)st.aida.splice(i,1);else{st.aida.push(k);if(st.aida.length>2)st.aida.shift()}redo();return $('[data-fuda="'+k+'"]')?.focus({preventScroll:true})}
  if(d.yaku){pick={yaku:d.yaku};return modal(YAKU[d.yaku],'<div class="files">'+Object.entries(HITO).map(([k,n])=>'<button data-hito="'+k+'" class="'+(st.yaku[d.yaku]===k?'in':'')+'">'+n+'</button>').join('')+'</div>')}
  if(d.hito){st.yaku[pick.yaku]=d.hito;pick=null;sheet.close();return redo()}
  if('kase' in d)return sawaru()
  if(d.ana){pick={ana:d.ana};return modal('空らん',goban(ana,d.ana,st.ana[d.ana]))}
  if(d.goban){const k=pick.ana;st.ana[k]=d.goban;pick=null;save();sheet.close();$('#ana').innerHTML=bun(ana,st.ana);return $('[data-ana="'+k+'"]')?.focus({preventScroll:true})}
  if(d.hiki)return hiku(d.hiki)
  if(d.tab){tab=+d.tab;return openBox()}
  if(d.open)return openPaper(d.open)
  return d.act&&click(d.act,b)
 }
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk, .kase7'))advance()
}
game.onclick=sheet.onclick=handle
sheet.addEventListener('close',()=>{if(!sheet.open){pick=nara=null;redo()}})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mix.playing)tomeru();deck.hush();if(deck.playing)deck.stop()}})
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
 kizamu()
 if(!deck.playing||!scenes[st.page]?.tape||deck.time()<till)return
 const n=scenes[st.page+1]?.tape,T=scenes[st.page].tape
 if(n&&n[0]===T[0]&&n[1]===T[2]&&!sheet.open)draw(st.page+1);else deck.stop()
},100)
cover()
