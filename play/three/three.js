import {scenes,DESK,LONG,tapes,after,WEEK,days,judge,pages,tips} from './plot.js'
import * as deck from './deck.js?3'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-three-1',END=scenes.length-1
const fresh=()=>({page:-1,gone:[],leaf:0,tape:'hoso',knob:0,at:0,hint:0,done:false,loud:false})
let st=fresh(),down=null,debounce=0
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'

// 物の絵
const reel=(x,on)=>'<g class="reel" style="transform-origin:'+x+'px 98px"><circle cx="'+x+'" cy="98" r="17" fill="#efe9dc"/><circle cx="'+x+'" cy="98" r="9" fill="#2b2724"/>'+[0,60,120,180,240,300].map(a=>'<rect x="'+(x-1.6)+'" y="86" width="3.2" height="6" fill="#2b2724" transform="rotate('+a+' '+x+' 98)"/>').join('')+'</g>'
const cassette=(label,alt,cut)=>'<svg class="cassette" viewBox="0 0 300 '+(cut?262:192)+'" role="img" aria-label="'+alt+'">'+
 (cut?'<path d="M92 184C86 236 150 214 168 232S214 246 236 226" fill="none" stroke="#1c120d" stroke-width="9"/><path d="M92 184C86 236 150 214 168 232S214 246 236 226" fill="none" stroke="#7a5038" stroke-width="6.5"/><path d="M231 219l12 13" stroke="#efe6cd" stroke-width="1.6"/>':'')+
 '<rect x="4" y="4" width="292" height="184" rx="11" fill="#3b3633"/><rect x="4" y="4" width="292" height="184" rx="11" fill="none" stroke="#6b625b" stroke-width="2"/>'+
 '<rect x="20" y="17" width="260" height="122" rx="5" fill="#efe4c8"/><path d="M20 61H280" stroke="#a94b36" stroke-width="3"/><text x="150" y="49" text-anchor="middle" font-size="25" fill="#2f2a25">'+label+'</text>'+
 '<rect x="62" y="72" width="176" height="52" rx="26" fill="#4a423c"/><rect x="118" y="80" width="64" height="36" rx="3" fill="#1c1816"/><path d="M118 80h28a30 30 0 0 1 0 36h-28z" fill="#5a3b2a"/>'+reel(92)+reel(208)+
 '<path d="M62 188L74 150H226L238 188Z" fill="#2d2926" stroke="#6b625b" stroke-width="1.5"/><circle cx="98" cy="172" r="5" fill="#120f0e"/><circle cx="202" cy="172" r="5" fill="#120f0e"/>'+[[16,16],[284,16],[16,176],[284,176]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#8b8178"/>').join('')+'</svg>'
const docs={
 news:'<article class="paper news"><small>夕凪新聞　　平成六年二月七日</small><h3>清水徳蔵さん死去</h3><p>三日早朝、川ぞいで倒れているのが見つかった。食堂を営み、移転する店のまとめ役だった。</p><h3>移転の同意書、六日に届く</h3><p>清水さん本人の判がある同意書を、六日、家族が役場へ届けた。</p></article>',
 tofu:'<article class="paper hand"><h3>とうふ　あぶらあげ　おから</h3><p>水曜と土曜の夕方、ラッパを鳴らしてまわります。</p><p>お鍋か、ボウルを持って、出てきてください。</p><p>寒い日は、湯どうふをどうぞ。</p></article>',
 shoku:'<article class="paper hand menu3"><h3>子ども　コロッケ一つ　十円</h3><p>宿題がおわった子は、もう一つ。</p><p class="sign">食堂　徳蔵</p></article>',
 gakko:'<article class="paper form"><h3>学校だより　一月</h3><small>夕凪小学校</small><p>下校の歌は、平日の四時に流しています。</p><p>いまの「ふるさと」は、二月四日まで。七日からは、六年生のつくった歌になります。どうぞ、耳をすませてください。</p></article>',
 seizai:'<article class="paper form"><h3>ごあいさつ</h3><small>平成六年一月　夕凪製材所</small><p>一月末で、仕事を終えます。五十二年のあいだ、ありがとうございました。</p><p>毎日のサイレンでは、ごめいわくをおかけしました。</p></article>',
 setsu:'<article class="paper hand"><h3>せつぶん　豆まき</h3><p>二月三日（木）　午後四時　神社にて</p><p>豆は、神社で用意します。おにの役を、ひとり、さがしています。</p></article>'
}
const hoso=()=>cassette('二月三日　放送用','カセットテープ。札に、二月三日、放送用、と書いてある'),ichi=()=>cassette('一月　ためし録り','カセットテープ。札に、一月、ためし録り、と書いてある')
function still(k){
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
 else{deck.stop(s?.desk?st.at:0);if(st.loud)deck.scene(n===0||s?.end?'lake':s?.still?'paper':'')}
}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 if(n>DESK&&!st.done)return
 if(sheet.open)sheet.close()
 if(scenes[st.page]?.desk)st.at=deck.time()
 st.page=n;down=null;save();sound(n)
 const s=scenes[n]
 if(s.desk)game.innerHTML=desk()
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第三章　死者の署名　了</small><h2>四月。今度は、別の人が<br>「同意した」と放送された。</h2><p class="tail">本人は、そんな覚えはないと言った。</p>'+button('deskagain','机を見直す','cta')+button('home','表紙へ','line')+'</div></main>'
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
 modal('町の書類　'+(st.leaf+1)+' ／ '+pages.length,'<div class="leaf">'+docs[pages[st.leaf].k]+'</div><div class="answers turn">'+button('leafback','前へ')+button('tell','二人に見せる','gold')+button('leafnext','めくる')+'</div>',true)
}
function recal(focus){save();$('#cal').innerHTML=calbox();if(focus)$(focus)?.focus({preventScroll:true})}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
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
 case 'close':return sheet.close()
 case 'play':if(deck.playing){deck.stop();st.at=deck.time();save()}else startAt(st.tape,deck.time()>=LONG-.2?0:deck.time());return tick()
 case 'restore':st.gone=[];return recal('.day')
 case 'answer':{
  const r=judge(left()[0].id)
  if(r)return say(r)
  st.done=true;return draw(DESK+1)}
 case 'binder':return binder(st.leaf)
 case 'leafnext':return binder(st.leaf+1)
 case 'leafback':return binder(st.leaf-1)
 case 'tell':return say(pages[st.leaf].say,button('binder','つづりに戻る','gold')+button('close','机に戻る'))
 case 'hint':case 'more':st.hint=a==='more'?Math.min(st.hint+1,3):Math.max(st.hint,1);save();return say(tips[st.hint-1],button('close','机に戻る','gold')+(st.hint<3?button('more','もう少し聞く'):''))
 case 'solved':return draw(DESK+1)
 case 'deskagain':return draw(DESK)
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const b=e.target.closest('button')
 if(b){
  const {act,day,week,tape}=b.dataset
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
