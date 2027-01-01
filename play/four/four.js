import {scenes,DESK,ana,LONG,KNIFE,cells,koe,oku,places,box,split,said,judge1,judge2,judgeD,DAYS,TIMES,truthD,drawers,none,people,roles,tips,stuck} from './plot.js?5'
import {map,ring,paper} from './papers4.js?2'
import {nidai,futatsu} from '../shiryo/okuri.js?1'
import * as deck from '../three/deck.js?6'
import {memo} from '../memo.js'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
import {picture} from '../film.js'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-four-2',END=scenes.length-1,FILES=['../four/oku2','../four/koe']
const fresh=()=>({page:-1,cuts:[],place:{},why:{},who:{},proof:{},day:{},time:{},open:[],ana:{},knob:0,at:0,hint:{},done:0,loud:false})
let st=fresh(),down=null,debounce=0,till=LONG,pick=null,nara=null,tab=4
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='',more='')=>'<button class="'+cl+'" data-act="'+act+'" '+more+'>'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
const mine=()=>scenes[st.page]?.desk||0,stage=()=>mine()===3||st.done>1?3:1

const fixed='<article class="plate"><small>展示　四十一</small><h3>四分間の放送</h3><p>平成六年四月十二日。会合のために、<b>小野寺　透</b>がつないだ声を、<b>黒澤澄江</b>が本物と思い、町へ流した。</p><p><b>早瀬千景</b>は、四分後に止めた。</p></article>'
const tsuki=on=>{
 const clip='<article class="clip"><small>夕凪新聞　二月七日</small><h3>清水徳蔵さん死去</h3><h3>移転の同意書、六日に届く</h3></article>',mini='<article class="plate mini4"><small>展示　四十一</small><h3>偽りの放送</h3></article>',shot='<div class="print">'+picture(-1)+'</div>'
 return '<div class="jiken"><svg aria-hidden="true"><path/></svg>'+[[clip,'二月','徳蔵さんが亡くなる。<br>町が、二つにわれる。'],[mini,'四月','「源一が同意」と放送。<br>千景さんが責められる。'],[shot,'八月','だれかが、<br>千景さんの声を流す。']].map(([v,m,t],i)=>'<div class="ev'+(on===i?' lit':on<0?'':' off')+'"><div class="obj4">'+v+'<i class="pushpin"></i></div><p><b>'+m+'</b>'+t+'</p></div>').join('')+'</div>'
}
const bits=()=>'<div class="bits" role="img" aria-label="切ったテープが三つ。黒澤音響堂の、は食堂の庭、縄の音。黒澤源一さんが、は校庭、豆まきとのこぎり。移転に同意されました、は食堂の中、徳蔵さんの咳"><img src="play/four/kire.webp?2" alt="" draggable="false">'+[['黒澤音響堂の','食堂の庭','縄の音'],['黒澤源一さんが','校庭','豆まき、のこぎり'],['移転に同意されました','食堂の中','徳蔵さんの咳']].map(([a,b,c])=>'<div><b>'+a+'</b><span>'+b+'<small>'+c+'</small></span></div>').join('')+'</div>'
const hasami='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.6 8.6L20 18.8M7.6 15.4L20 5.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/><circle cx="5.4" cy="6.9" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="5.4" cy="17.1" r="2.7" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
const toki=(a,t)=>'<div class="toki paper"><h3>'+t+'</h3>'+a.map(([h,w,v])=>'<div><b>'+h+'</b><span>'+w+'<small>「'+v+'」</small></span></div>').join('<i></i>')+'</div>'
const moto='<div class="paper moto"><p><b>黒澤音響堂の</b>前で、青い傘が見つかりました。</p><p><b>黒澤源一さんが</b>、福豆をくばっています。</p><p>清水徳蔵さんが、<b>移転に同意されました</b>。</p></div>'
function still(k){
 return {memo2:()=>memo(2),memo4:()=>memo(4,'黒澤源一'),photo:()=>'<div class="print">'+picture(-1)+'</div>',tsuki:()=>tsuki(-1),tsuki4:()=>tsuki(1),
 map3:()=>map(null,[['niwa','一'],['koutei','二'],['shoku','三']]),jikan:()=>toki([['お昼','校庭','黒澤源一さんが'],['四時','食堂','移転に同意されました'],['夕方','食堂の庭','黒澤音響堂の']],'二月二日（水）'),modoru:()=>toki([['夕方','食堂の庭','黒澤音響堂の'],['お昼','校庭','黒澤源一さんが'],['四時','食堂','移転に同意されました']],'四月十二日の放送'),kire:bits,fixed:()=>fixed,moto:()=>moto}[k]?.()||paper(k)
}

// 机
const names=a=>(a||[]).map(k=>box[k][0]).join('、')
const machine=()=>'<div class="machine"><div class="cap" aria-live="polite"><p></p></div><small class="note3"></small><div class="run"><button class="playbtn" data-act="play"></button><input id="pos" type="range" min="0" max="'+LONG+'" step=".1" value="'+st.at+'" aria-label="テープの位置"></div><label class="knob"><span>手前の声</span><input id="knob" type="range" min="0" max="100" value="'+st.knob+'" aria-label="つまみ。右に回すと、奥の音が大きくなる"><span>奥の音</span></label></div>'
const strip=()=>'<div class="strip" role="group" aria-label="四月の放送のテープ。はさみの印で切る">'+cells.map((c,i)=>(i?'<button data-cut="'+i+'" aria-pressed="'+st.cuts.includes(i)+'" aria-label="'+cells[i-1]+'と'+c+'の間を'+(st.cuts.includes(i)?'つなぐ':'切る')+'"><span>'+hasami+'</span></button>':'')+'<b>'+c+'</b>').join('')+'</div>'
const rows=()=>split(st.cuts).map(k=>'<div class="piece"><button class="hear" data-hear="'+k+'" aria-label="'+said(k)+'を聞く">▶</button><div><strong>'+said(k)+'</strong><button data-where="'+k+'">'+(st.place[k]?places[st.place[k]][0]:'どこで？')+'</button><button data-why="'+k+'">'+(names(st.why[k])||'決め手は？')+'</button></div></div>').join('')
const slots=()=>Object.entries(roles).map(([r,t])=>'<div class="piece role"><div><strong>'+t+'</strong><button data-who="'+r+'">'+(people[st.who[r]]||'だれ？')+'</button><button data-proof="'+r+'">'+(names(st.proof[r])||'決め手は？')+'</button></div></div>').join('')
const days=()=>Object.keys(truthD).map((k,i)=>'<div class="piece role"><div class="d3"><strong>'+said(k)+'<small>'+places[['niwa','koutei','shoku'][i]][0]+'</small></strong><button data-day4="'+k+'">'+(DAYS[st.day[k]]||'何日？')+'</button><button data-time4="'+k+'">'+(TIMES[st.time[k]]||'いつごろ？')+'</button></div></div>').join('')+'<div class="piece role"><div><strong>日の決め手</strong><button class="wide4" data-proof="day">'+(names(st.proof.day)||'決め手は？')+'</button></div></div>'
const list=()=>[rows,days,slots][mine()-1]()
function desk(n){
 return '<main class="desk two three four">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+['この放送の時、千景さんは、どこにいた？','三つの声は、いつ録られた？','だれが、何をした？'][n-1]+'</h2><p>'+['場所と、決め手になる資料を二つ。','日と、時刻。決め手になる資料を二つ。','札の空らんを、三つうめる。'][n-1]+'</p></div>'+
 (n===1?'<div class="board"><div class="left4">'+machine()+'<div id="strip">'+strip()+'</div></div><div class="rows" id="rows">'+rows()+'</div></div>'
 :n===2?'<div class="board solo"><div class="rows" id="rows">'+days()+'</div></div>'
 :'<div class="board"><div class="left4 slips"><button data-open="sagyo"><b>作業票</b><span>四月十二日（火）</span>'+ring('と')+'</button><button data-open="kirikae"><b>切りかえ簿</b><span>入、切</span>'+ring('す')+ring('ち')+'</button></div><div class="rows" id="rows">'+slots()+'</div></div>')+
 '<div class="tools4">'+button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn')+button('offer','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done>=n?button('solved','解決後へ','gold'):'')+'</div></section></main>'
}
const redo=()=>{save();const r=$('#rows');if(r)r.innerHTML=list();const s=$('#strip');if(s)s.innerHTML=strip()}
function tick(){
 const s=scenes[st.page],at=deck.time(),k=st.knob/100
 if(s?.desk===1){
  if(deck.playing&&at>=till){deck.stop(till>=LONG?0:till);st.at=deck.time();till=LONG;save()}
  const now=deck.time(),v=koe.find(l=>now>=l[0]&&now<l[1]),o=oku.find(l=>now>=l[0]&&now<l[1]),b=$('.playbtn')
  let t=deck.playing?'……':'再生を押して、つまみを回す'
  if(deck.playing||now>0){if(o&&k>=.7)t='〔'+o[2]+'〕';else if(v)t=k<.7?v[2]:'（声が、遠くなった）';else if(o)t=k>=.4?'〔'+o[2]+'〕':'（奥で、何か鳴っている）';else if(now>0)t='……'}
  const p=$('.cap p');if(p&&p.textContent!==t)p.textContent=t
  const note=!st.loud?'いまは「音なし」。右上を押すと音が出ます':'',m=$('.note3');if(m&&m.textContent!==note)m.textContent=note
  const label=deck.playing?'とめる':'再生';if(b&&b.textContent!==label)b.textContent=label
  if($('#pos')&&(deck.playing||document.activeElement!==$('#pos')))$('#pos').value=now
 }else if(s?.tape){
  const v=koe.find(l=>at>=l[0]&&at<l[1]),t=v?v[2]:deck.playing?'……':'「黒澤音響堂の、黒澤源一さんが、移転に同意されました」',p=$('.speech p')
  if(deck.playing&&at>=11.5)deck.stop(0)
  if(p&&p.textContent!==t)p.textContent=t
 }
}
setInterval(tick,80)
const startAt=at=>deck.play('april',FILES,LONG,at,st.knob/100,st.loud)
function sound(n){
 const s=scenes[n]
 if(s?.tape)deck.play('april',FILES,LONG,.6,0,st.loud)
 else{deck.stop(s?.desk===1?st.at:0);if(st.loud)deck.scene(n===0||s?.end?'lake':'')}
}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 const g=DESK.findIndex((d,i)=>n>d&&st.done<=i);if(g>=0)n=DESK[g]
 if(sheet.open)sheet.close()
 if(mine()===1)st.at=deck.time()
 st.page=n;down=null;pick=null;till=LONG;save();sound(n)
 const s=scenes[n]
 if(s.desk===4)game.innerHTML='<main class="desk two three four">'+art(15)+bar()+matome(ana,st.ana,st.done>=4,button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn'))+'</main>'
 else if(s.desk)game.innerHTML=desk(s.desk)
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第四章　ありえない放送　了</small><h2>母を責めた人が、なぜ、<br>母の声を流したのか。</h2><p>第四章　了</p>'+button('five','第五章へ','cta')+button('deskagain','机を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
  const item=s.still?still(s.still):''
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two three four">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+s.name+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第四章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0);tick();ito();$('.jiken img')?.addEventListener('load',ito)
}
// ピンからピンへ糸をわたす
function ito(){
 const j=$('.jiken');if(!j)return
 const o=j.getBoundingClientRect(),p=[...j.querySelectorAll('.pushpin')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2-o.x,r.y+r.height/2-o.y]})
 j.querySelector('svg path').setAttribute('d','M'+p[0]+p.slice(1).map((b,i)=>'Q'+[(p[i][0]+b[0])/2,(p[i][1]+b[1])/2+16]+' '+b).join(''))
}
addEventListener('resize',ito)
function cover(){
 last=st.page;deck.stop(0);deck.hush();st.page=-1;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2">ありえない<span>放送</span></h1><p>母の声が、うそをついた日。</p></div><div class="begin"><div>第四章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>一〜三章の資料も使います。箱に入っています。　<a href="ch3.html">第三章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=wide?'wide':'';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')
// 調査の箱。pick があれば、決め手の紙を選ぶ。
const chosen=()=>pick?(st[pick.list][pick.id]??=[]):[]
function openBox(){
 const keys=Object.keys(box).filter(k=>box[k][1]===tab&&(box[k][2]||1)<=stage()&&(!box[k][3]||st.open.includes(box[k][3]))),c=chosen()
 modal('調査の箱'+(pick?'　決め手を選ぶ':''),(nara?'<p class="picking">『'+box[nara][0]+'』と、ならべる資料を選ぶ</p>':'')+(pick?'<p class="picking">『'+pick.title+'』　'+(c.length?names(c):'二つまで')+'</p>':'')+
 '<div class="tabs4">'+[4,1,2,3,5].map(n=>'<button data-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+(n===5?'書庫':n===4?'新しい':'第'+' 一二三'[n]+'章')+'</button>').join('')+'</div><div class="files">'+keys.map(k=>'<button data-open="'+k+'" class="'+(c.includes(k)?'in':'')+'">'+box[k][0]+'</button>').join('')+(tab===5?button('shoko',keys.length?'ほかの引き出しを開ける':'書庫の引き出しを開ける','more4'):'')+(pick||nara?'':button('nidai','もう一台で見る','more4 dai2'))+'</div>'+(pick?'<div class="answers">'+button('close','これでよい','gold')+'</div>':''),true)
}
function shoko(){
 modal('書庫','<p class="ask4">小野寺「どなたの引き出しを、開けましょうか」</p><div class="hikis">'+drawers.map(n=>{const k=Object.keys(box).find(k=>box[k][3]===n),on=st.open.includes(n);return '<button data-hiki="'+n+'" class="'+(on?'on':'')+'" aria-label="'+n+'の引き出し'+(on?'。開けた':'')+'"><b>'+n+'</b>'+(on?'<small>'+(k?box[k][0]:'空')+'</small>':'')+'</button>'}).join('')+'</div>',true)
}
function hiku(n){
 const k=Object.keys(box).find(k=>box[k][3]===n);if(!st.open.includes(n))st.open.push(n);save()
 return k?openPaper(k):say(none,button('shoko','書庫に戻る','gold')+button('close','机に戻る'))
}
function openPaper(k){
 if(nara&&nara!==k){const x=nara;nara=null;return modal(box[x][0]+'　と　'+box[k][0],futatsu(paper(x),paper(k))+'<div class="answers">'+button('box','箱に戻る')+button('close','机に戻る','gold')+'</div>',true)}
 nara=null
 tab=box[k][1];const c=chosen(),on=c.includes(k)
 modal(box[k][0],'<div class="leaf4">'+paper(k)+'</div><div class="answers">'+button('box',pick?'箱に戻る':'箱を見る')+(pick?'':button('narabe','もう一枚ならべる','','data-k="'+k+'"'))+(box[k][3]?button('shoko','書庫を見る'):'')+(pick?button('take',on?'決め手から外す':c.length>1?'二つ選んである':'決め手にする','gold','data-k="'+k+'"'+(!on&&c.length>1?' disabled':'')):'')+'</div>',true)
}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>第四章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));draw(0)}
function click(a,b){
 switch(a){
 case 'loudstart':return begin(true)
 case 'start':return begin(false)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':return draw(st.page+1)
 case 'prev':return draw(st.page-1)
 case 'home':return cover()
 case 'menu':return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':
  st.loud=!st.loud;save();$('.volume').outerHTML=volume();st.loud?deck.unlock():deck.hush()
  if(mine()===1&&deck.playing)return startAt(deck.time())
  if(scenes[st.page]?.tape)sound(st.page)
  return
 case 'close':pick=nara=null;sheet.close();return redo()
 case 'play':till=LONG;if(deck.playing){deck.stop();st.at=deck.time();save()}else startAt(deck.time()>=LONG-.2?0:deck.time());return tick()
 case 'box':return openBox()
 case 'narabe':nara=b.dataset.k;return openBox()
 case 'nidai':return modal('もう一台で見る',nidai(4,stage()===3?1:0,st.open)+'<div class="answers">'+button('box','箱に戻る','gold')+'</div>',true)
 case 'shoko':return shoko()
 case 'take':{const c=chosen(),k=b.dataset.k,i=c.indexOf(k);i<0?c.length<2&&c.push(k):c.splice(i,1);save();return openBox()}
 case 'offer':{
  if(deck.playing)deck.stop()
  const n=mine(),r=[judge1,judgeD,judge2][n-1](st)
  if(r)return say(r)
  st.done=Math.max(st.done,n);return draw(st.page+1)}
 case 'hint':case 'more':{const k=stuck(st,mine());st.hint[k]=a==='more'?Math.min((st.hint[k]||1)+1,3):st.hint[k]||1;save();return say(tips[k][st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<3?button('more','もう少し聞く'):''))}
 case 'solved':return draw(st.page+1)
 case 'mato':{const r=hantei(ana,st.ana);if(r)return say(r);st.done=4;return draw(st.page+1)}
 case 'mhint':case 'mmore':{const k=nayami(ana,st.ana),t=ana.tips[k];st.hint[k]=a==='mmore'?Math.min((st.hint[k]||1)+1,t.length):st.hint[k]||1;save();return say(t[st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<t.length?button('mmore','もう少し聞く'):''))}
 case 'five':location.href='ch5.html';return
 case 'deskagain':return draw(DESK[0])
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const g=e.target.closest('[data-place]')
 if(g&&sheet.contains(g)){st.place[pick.id]=g.dataset.place;pick=null;sheet.close();return redo()}
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if(d.cut){const i=+d.cut;st.cuts=st.cuts.includes(i)?st.cuts.filter(x=>x!==i):[...st.cuts,i];redo();return $('[data-cut="'+i+'"]')?.focus({preventScroll:true})}
  if(d.hear){const [x,y]=d.hear.split('-').map(Number);till=KNIFE[y];return startAt(KNIFE[x])}
  if(d.where){pick={id:d.where};return modal(d.where==='0-7'?'この放送は、どこで？':'『'+said(d.where)+'』は、どこで？',map(st.place[d.where]||'-'),true)}
  if(d.why||d.proof){const id=d.why||d.proof;pick={list:d.why?'why':'proof',id,title:d.why?said(id):roles[id]||'日の決め手'};return openBox()}
  if(d.who){pick={id:d.who};return modal(roles[d.who],'<div class="files">'+Object.entries(people).map(([k,n])=>'<button data-person="'+k+'" class="'+(st.who[d.who]===k?'in':'')+'">'+n+'</button>').join('')+'</div>')}
  if(d.day4||d.time4){const D=d.day4?DAYS:TIMES,a=d.day4?'day':'time';pick={id:d.day4||d.time4,at:a};return modal('『'+said(pick.id)+'』は、'+(d.day4?'何日の声？':'いつごろ？'),'<div class="files">'+Object.entries(D).map(([k,n])=>'<button data-set4="'+k+'" class="'+(st[a][pick.id]===k?'in':'')+'">'+n+'</button>').join('')+'</div>')}
  if(d.set4){st[pick.at][pick.id]=d.set4;pick=null;sheet.close();return redo()}
  if(d.ana){pick={id:d.ana,ana:1};return modal('空らん',goban(ana,d.ana,st.ana[d.ana]))}
  if(d.goban){const k=pick.id;st.ana[k]=d.goban;pick=null;save();sheet.close();$('#ana').innerHTML=bun(ana,st.ana);return $('[data-ana="'+k+'"]')?.focus({preventScroll:true})}
  if(d.hiki)return hiku(d.hiki)
  if(d.person){st.who[pick.id]=d.person;pick=null;sheet.close();return redo()}
  if(d.tab){tab=+d.tab;return openBox()}
  if(d.open)return openPaper(d.open)
  return d.act&&click(d.act,b)
 }
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk'))advance()
}
game.onclick=sheet.onclick=handle
sheet.addEventListener('close',()=>{if(!sheet.open)pick=nara=null;redo()})
sheet.onkeydown=e=>{const g=e.target.closest?.('[data-place]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();handle(e)}}
game.oninput=e=>{
 if(e.target.id==='knob'){st.knob=+e.target.value;deck.knob(st.knob/100);save();tick()}
 if(e.target.id==='pos'){const v=+e.target.value;till=LONG;deck.playing?startAt(v):deck.stop(v);tick()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(deck.playing)deck.stop();deck.hush()}})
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
cover()
