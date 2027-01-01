import {scenes,DESK,MATO,ana,LONG,tapes,after,WEEK,days,judge,pages,tips} from './plot.js?7'
import {nidai} from '../shiryo/okuri.js?1'
import * as deck from './deck.js?6'
import {docs,cassette} from '../papers.js?2'
import {memo} from '../memo.js'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-three-1',END=scenes.length-1
const fresh=()=>({page:-1,gone:[],leaf:0,tape:'hoso',knob:0,at:0,hint:0,done:false,ana:{},mh:{},mato:false,loud:false})
let st=fresh(),down=null,debounce=0,blank=''
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'

// 物の絵
const hoso=()=>cassette('二月三日　放送用','カセットテープ。札に、二月三日、放送用、と書いてある'),ichi=()=>cassette('一月　ためし録り','カセットテープ。札に、一月、ためし録り、と書いてある')
function still(k){
 if(k==='memo')return memo(2)
 if(k==='cassette')return '<div class="obj">'+hoso()+'</div>'
 if(k==='both')return '<div class="obj two3">'+hoso()+ichi()+'</div>'
 if(k==='cut')return '<div class="obj">'+cassette('二月三日　放送用','カセットテープ。外へ出たテープの先が、ななめに切られている',true)+'</div>'
 if(k==='koyomi')return '<div class="paper koyomi solved">'+calendar(days.filter(d=>d.id!=='2-2').map(d=>d.id),false)+'</div>'
 return docs[k]
}
function calendar(gone,live){
 const cell=d=>{const x=gone.includes(d.id),t=(d.d===1||d.id==='1-17'?'<small>'+d.m+'月</small>':'')+d.d,c='day'+(x?' x':'')+(!live&&!x?' maru3':'');return live?'<button class="'+c+'" data-day="'+d.id+'" aria-pressed="'+x+'" aria-label="'+d.name+'　'+d.w+'曜'+(x?'　消した':'')+'">'+t+'</button>':'<span class="'+c+'">'+t+'</span>'}
 return '<div class="cal"'+(live?'':' role="img" aria-label="暦。二月二日の水曜に、丸がついている"')+'>'+WEEK.map((w,i)=>live?'<button class="wk" data-week="'+w+'" aria-label="'+w+'曜をまとめて消す、戻す">'+w+'</button>':'<span class="wk">'+w+'</span>').join('')+days.map(cell).join('')+'</div>'
}
const left=()=>days.filter(d=>!st.gone.includes(d.id))
const verdict=()=>{const l=left();return l.length===1?button('answer',l[0].name+'だと思う','gold'):'<p class="rest">'+(l.length?'残り '+l.length+'日':'全部、消えてしまった')+'</p>'}
const calbox=()=>calendar(st.gone,true)+'<div class="calfoot">'+verdict()+(st.gone.length?button('restore','全部戻す'):'')+'</div>'
function desk(){
 return '<main class="desk two three">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>このテープは、いつ録られた？</h2><p>あるはずのない日を、暦から消していこう。</p></div>'+
 '<div class="board"><div class="machine"><div class="tabs">'+Object.entries(tapes).map(([k,t])=>'<button data-tape="'+k+'" aria-pressed="'+(k===st.tape)+'">'+t.name+'</button>').join('')+'</div>'+
 '<div class="cap" aria-live="polite"><p></p></div><small class="note3"></small>'+
 '<div class="run"><button class="playbtn" data-act="play"></button><input id="pos" type="range" min="0" max="'+LONG+'" step=".1" value="'+st.at+'" aria-label="テープの位置"></div>'+
 '<label class="knob"><span>手前の声</span><input id="knob" type="range" min="0" max="100" value="'+st.knob+'" aria-label="つまみ。右に回すと、奥の音が大きくなる"><span>奥の音</span></label></div>'+
 '<div class="right3"><div class="paper koyomi" id="cal">'+calbox()+'</div><button class="binder" data-act="binder"><i></i><span>町の書類<small>平成六年　冬</small></span></button></div></div>'+
 '<div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done?button('solved','解決後へ','gold'):'')+'</div></section></main>'
}
// 録音機の表示。字幕は、音を出していなくても同じことが分かるようにする。
function tick(){
 const at=deck.time(),s=scenes[st.page]
 if(s?.desk){
  if(deck.playing&&at>=LONG){deck.stop(0);st.at=0;save()}
  const now=deck.time(),k=st.knob/100,on=tapes[st.tape].lines.filter(l=>now>=l[0]&&now<l[1]),koe=on.find(l=>l[3]==='声'),oku=on.find(l=>l[3]==='奥')
  let t=''
  if(koe&&k<.7)t=koe[2]
  else if(oku)t=k>=.4?'〔'+oku[2]+'〕':'（奥で、何か鳴っている）'
  else if(koe)t='（声が、遠くなった）'
  else if(deck.playing)t='……'
  if(!deck.playing&&!t)t='再生を押して、つまみを回す'
  const note=!st.loud?'いまは「音なし」。右上を押すと音が出ます':deck.playing&&now>1.5&&!deck.ready()?'音を出せません。ページを読み直してください':'',m=$('.note3')
  if(m&&m.textContent!==note)m.textContent=note
  const p=$('.cap p'),b=$('.playbtn'),label=deck.playing?'とめる':'再生'
  if(p&&p.textContent!==t)p.textContent=t
  if(b&&b.textContent!==label){b.textContent=label;$('.machine').classList.toggle('on',!!deck.playing)}
  if($('#pos')&&document.activeElement!==$('#pos')||deck.playing)$('#pos').value=now
 }else if(s?.tape==='seki'&&deck.playing==='after'){
  const c=after.seki.filter(l=>at>=l[0]&&at<l[1]+.5).pop(),t=c?c[2]:'……',p=$('.speech p')
  if(p&&p.textContent!==t)p.textContent=t
  if(at>=after.yoshi&&!sheet.open)draw(st.page+1)
 }
}
setInterval(tick,80)
const startAt=(name,at)=>deck.play(name,tapes[name].files,LONG,at,st.knob/100,st.loud)
function sound(n){
 const s=scenes[n]
 if(s?.tape==='koe')deck.play('koe',tapes.hoso.files,13,6.3,0,st.loud)
 else if(s?.tape==='seki')deck.play('after',['tsuzuki'],after.long,0,1,st.loud)
 else if(s?.tape==='yoshi'){if(deck.playing!=='after'||deck.time()<after.yoshi-.5)deck.play('after',['tsuzuki'],after.long,after.yoshi,1,st.loud)}
 else{deck.stop(s?.desk?st.at:0);if(st.loud)deck.scene(n===0||s?.end?'lake':'')}
}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 if(n>DESK&&!st.done)n=DESK
 if(n>MATO&&!st.mato)n=MATO
 if(sheet.open)sheet.close()
 if(scenes[st.page]?.desk)st.at=deck.time()
 st.page=n;down=null;save();sound(n)
 const s=scenes[n]
 if(s.desk)game.innerHTML=desk()
 else if(s.mato)game.innerHTML='<main class="desk two three four">'+art(15)+bar()+matome(ana,st.ana,st.mato,button('binder','町の書類','boxbtn')+button('kiku','テープの札','boxbtn'))+'</main>'
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第三章　死者の署名　了</small><h2>四月。今度は、別の人が<br>「同意した」と放送された。</h2><p class="tail">本人は、そんな覚えはないと言った。</p>'+button('four','第四章へ','cta')+button('deskagain','机を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
  const item=s.still?still(s.still):''
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two three">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+(s.name||'&nbsp;')+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第三章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0);tick()
}
function cover(){
 last=st.page;deck.stop(0);deck.hush();st.page=-1;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2">死者の<span>署名</span></h1><p>日付の合わない声が、一本だけ残っている。</p></div><div class="begin"><div>第三章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>この章は、音を聞く章です。字幕だけでも解けます。　<a href="ch2.html">第二章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=wide?'wide':'';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')
function binder(n){
 st.leaf=(n+pages.length)%pages.length;save()
 modal('町の書類　'+(st.leaf+1)+' ／ '+pages.length,'<div class="leaf">'+docs[pages[st.leaf].k]+'</div><div class="answers turn">'+button('leafback','前へ')+button('tell','二人に見せる','gold')+button('leafnext','めくる')+'</div>'+'<div class="answers">'+button('nidai','もう一台で見る')+'</div>',true)
}
function recal(focus){save();$('#cal').innerHTML=calbox();if(focus)$(focus)?.focus({preventScroll:true})}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.mato&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>第三章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));draw(0)}
function click(a){
 switch(a){
 case 'loudstart':return begin(true)
 case 'start':return begin(false)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':return draw(st.page+1)
 case 'prev':return draw(st.page-1)
 case 'home':return cover()
 case 'menu':return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':{
  st.loud=!st.loud;save();$('.volume').outerHTML=volume()
  st.loud?deck.unlock():deck.hush()
  if(scenes[st.page]?.desk&&deck.playing)return startAt(st.tape,deck.time())
  if(scenes[st.page]?.tape==='koe')sound(st.page)
  else if(deck.playing==='after')deck.play('after',['tsuzuki'],after.long,deck.time(),1,st.loud)
  return}
 case 'four':location.href='ch4.html';return
 case 'close':return sheet.close()
 case 'play':if(deck.playing){deck.stop();st.at=deck.time();save()}else startAt(st.tape,deck.time()>=LONG-.2?0:deck.time());return tick()
 case 'restore':st.gone=[];return recal('.day')
 case 'answer':{
  const r=judge(left()[0].id)
  if(r)return say(r)
  st.done=true;return draw(DESK+1)}
 case 'nidai':return modal('もう一台で見る',nidai(3,0,[])+'<div class="answers">'+button('binder','つづりに戻る','gold')+'</div>',true)
 case 'binder':return binder(st.leaf)
 case 'leafnext':return binder(st.leaf+1)
 case 'leafback':return binder(st.leaf-1)
 case 'tell':return say(pages[st.leaf].say,button('binder','つづりに戻る','gold')+button('close','机に戻る'))
 case 'hint':case 'more':st.hint=a==='more'?Math.min(st.hint+1,3):Math.max(st.hint,1);save();return say(tips[st.hint-1],button('close','机に戻る','gold')+(st.hint<3?button('more','もう少し聞く'):''))
 case 'solved':return draw(DESK+1)
 case 'kiku':return modal('テープ','<div class="obj">'+hoso()+'</div><p>お知らせの後に、咳と、「うん。それでいい」。</p>'+button('close','机に戻る','gold'))
 case 'mato':{const r=hantei(ana,st.ana);if(r)return say(r);st.mato=true;return draw(st.page+1)}
 case 'mhint':case 'mmore':{const k=nayami(ana,st.ana),t=ana.tips[k];st.mh[k]=a==='mmore'?Math.min((st.mh[k]||1)+1,t.length):st.mh[k]||1;save();return say(t[st.mh[k]-1],button('close','机に戻る','gold')+(st.mh[k]<t.length?button('mmore','もう少し聞く'):''))}
 case 'deskagain':return draw(DESK)
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const b=e.target.closest('button')
 if(b){
  const {act,day,week,tape,goban:g}=b.dataset,k=b.dataset.ana
  if(k){blank=k;return modal('空らん',goban(ana,k,st.ana[k]))}
  if(g){st.ana[blank]=g;save();sheet.close();$('#ana').innerHTML=bun(ana,st.ana);return $('[data-ana="'+blank+'"]')?.focus({preventScroll:true})}
  if(day){st.gone=st.gone.includes(day)?st.gone.filter(x=>x!==day):[...st.gone,day];return recal('[data-day="'+day+'"]')}
  if(week){const ids=days.filter(d=>d.w===week).map(d=>d.id),all=ids.every(i=>st.gone.includes(i));st.gone=[...st.gone.filter(i=>!ids.includes(i)),...(all?[]:ids)];return recal('[data-week="'+week+'"]')}
  if(tape){
   st.tape=tape;st.at=0;save();document.querySelectorAll('[data-tape]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tape===tape))
   deck.playing?startAt(tape,0):deck.stop(0);return tick()
  }
  return act&&click(act)
 }
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk'))advance()
}
game.onclick=sheet.onclick=handle
game.oninput=e=>{
 if(e.target.id==='knob'){st.knob=+e.target.value;deck.knob(st.knob/100);save();tick()}
 if(e.target.id==='pos'){const v=+e.target.value;deck.playing?startAt(st.tape,v):deck.stop(v);tick()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(deck.playing)deck.stop();deck.hush()}})
game.onpointerdown=e=>{down=[e.clientX,e.clientY]}
game.onpointercancel=()=>down=null
game.onpointerup=e=>{
 if(!down||st.page<0||scenes[st.page].desk||st.page===MATO)return
 const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){debounce=Date.now()+300;dx>0?draw(st.page-1):advance()}
}
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.repeat||st.page<0||scenes[st.page].desk||st.page===MATO)return
 if(e.key==='ArrowLeft')draw(st.page-1)
 if(e.key==='ArrowRight')advance()
})
cover()
