import {scenes,DESK,papers,order,none,tips,judge} from './plot.js'
import {sketch,view,DIRS} from './hall.js'
import {picture} from '../film.js'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),audio=$('#track'),key='yunagi-two-1',END=scenes.length-1
const fresh=()=>({page:-1,seen:[],none:false,open:false,lab:false,gone:[],dir:'西',hints:[0,0,0],done:false,loud:false})
let st=fresh(),down=null,debounce=0
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
function sound(){
 audio.pause();if(!st.loud)return
 const id=scenes[st.page]?.desk||scenes[st.page]?.still?'paper':st.page<0?'lake':null
 if(id){audio.src='play/'+id+'.mp3';audio.volume=.38;audio.play().catch(()=>{})}
}
// 紙の中身
const docs={
 gogai:'<article class="paper news"><small>夕凪新聞　号外　　平成六年八月十六日</small><h3>夏祭り、開催中止</h3><p>台風の大雨で、会場の町民運動場が水につかった。あす十七日の夏祭りは、中止と決まった。</p><p>町として迎える、最後の夏祭りになるはずだった。</p></article>',
 nittei:'<article class="paper form"><h3>建物取りこわし日程</h3><small>平成六年　夕凪町役場</small><table><tr><td>中学校</td><td>校舎、屋内運動場</td><td>六月二十日</td></tr><tr><td>公民館</td><td>本館、ホール</td><td>七月十五日</td></tr><tr><td>小学校</td><td>校舎、屋内運動場</td><td>八月五日</td></tr><tr><td>駐在所</td><td></td><td>八月二十四日</td></tr><tr><td>町民集会所</td><td></td><td>八月三十一日</td></tr><tr><td>役場</td><td></td><td>九月三十日</td></tr></table></article>',
 kairan:'<article class="paper hand"><h3>回覧　夏祭りのお知らせ</h3><small>七月二十八日</small><p>一、店は、菓子、金魚、食堂のほか。</p><p>一、盆踊りの輪は、石灰で大きく描きます。ことしは、みんなで一つの輪になりましょう。</p><p>一、浴衣でどうぞ。</p></article>',
 log:'<article class="paper form"><h3>町民集会所　利用簿</h3><table><tr><th>日</th><td>八月十七日（水）</td></tr><tr><th>用件</th><td>のこりの建具、店の棚の引き取り</td></tr><tr><th>時間</th><td>午前九時から正午まで<br>→ 夕方まで延ばす</td></tr><tr><th>控え</th><td>運び出す前に、店の形に並べて見たいとの申し出。子ども大ぜい。湯、使う。</td></tr><tr><th>鍵</th><td><b class="maru">と</b></td></tr></table></article>',
 tag:'<article class="paper tag"><i></i><p>清水徳蔵<small>図面のため　冬に採寸</small></p></article>',
 tagback:'<article class="paper tag"><i></i><p></p></article>',
 news:'<article class="paper news"><small>夕凪新聞　　平成六年二月七日</small><h3>清水徳蔵さん死去</h3><p>三日早朝、川ぞいで倒れているのが見つかった。食堂を営み、移転する店のまとめ役だった。</p><h3>移転の同意書、六日に届く</h3><p>清水さん本人の判がある同意書を、六日、家族が役場へ届けた。</p></article>'
}
const img=k=>'<img class="sheetimg" src="play/two/'+papers[k].img+'.webp" alt="'+papers[k].alt+'" draggable="false">'
const thumb=k=>papers[k].img?'<img src="play/two/'+papers[k].img+'.webp" alt="" draggable="false">':k==='photo'?picture(3):'<span class="mini">'+(k==='nittei'?'建物<br>取りこわし<br>日程':'回覧<br>夏祭りの<br>お知らせ')+'</span>'
function still(k){
 if(k==='both')return '<div class="pair"><div class="print">'+picture(3,true)+'</div>'+docs.gogai.replace(/<p>.*<\/p>/,'')+'</div>'
 if(k==='photo')return '<button class="print" data-act="bigphoto">'+picture(3,true)+'</button>'
 if(k==='hall')return '<div class="paper hallpaper">'+sketch(new Set('いろ'),'東',false)+'</div>'
 if(k==='hikae')return '<button class="paper hikae" data-act="bighikae">'+img('hikae')+'</button>'
 return docs[k]
}
const stage=()=>st.open?2:st.none?1:0
function desk(){
 if(st.lab)return lab()
 return '<main class="desk two">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+(st.none?'図面の三つではない。<br>では、どこで？':'この祭りは、どの建物で開かれた？')+'</h2><p>'+(st.none?'ほかの紙も、みおさんに見せてみよう。':'写真の四つの壁と、図面を見くらべよう。')+'</p></div>'+
 '<div class="pile">'+order.map(k=>'<button class="scrap s-'+k+'" data-paper="'+k+'">'+thumb(k)+'<b>'+papers[k].name+'</b></button>').join('')+'</div>'+
 '<div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done?button('solved','解決後へ','gold'):st.open?button('lab','見取り図を使う','gold'):button('none','合う建物がない','gold'))+'</div></section></main>'
}
function lab(){
 const g=new Set(st.gone)
 return '<main class="desk two">'+art(15)+bar()+'<section class="bench work"><div class="ask"><h2>お祭りの日の、集会所の形は？</h2><p>赤い印を押すと外れる。人を押すと向きが変わる。</p></div>'+
 '<div class="paper hallpaper">'+sketch(g,st.dir)+'</div>'+
 '<div class="compare"><figure>'+view(g,st.dir)+'<figcaption>ここから見ると</figcaption></figure><button data-act="bigfront"><span class="print">'+picture(-1)+'</span><b>正面の写真</b></button></div>'+
 '<div class="consult">'+button('pile','紙の束へ')+button('hint','二人に聞く')+button('show','みおに見せる','gold')+'</div></section></main>'
}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 if(n>DESK&&!st.done)return
 if(sheet.open)sheet.close()
 st.page=n;down=null;save()
 const s=scenes[n]
 if(s.desk)game.innerHTML=desk()
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第二章　ないはずの祭り　了</small><h2>徳蔵さんは、ほんとうに<br>同意していたのか。</h2><p>第二章はここまでです。</p>'+button('deskagain','紙の束を見直す','cta')+button('home','表紙へ','line')+'</div></main>'
 else{
 const item=s.still?still(s.still):''
 game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
 '<footer><div class="speech"><strong>'+s.name+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第二章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0);sound()
}
function cover(){
 last=st.page;st.page=-1;audio.pause();if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2">ないはずの<span>祭り</span></h1><p>記録にない一日を、覚えている人がいる。</p></div><div class="begin"><div>第二章</div>'+button('start','第二章を始める','cta')+(last>=0?button('resume','続きから','line'):'')+'<small><a href="./">第一章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=wide?'wide':'';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')
function paper(k){
 if(!st.seen.includes(k)){st.seen.push(k);save()}
 const p=papers[k],body=k==='photo'?'<div class="scrollpic pair2"><p>正面の写真</p>'+picture(-1)+'<p>後ろからの写真</p>'+picture(3,true)+'</div>':p.img?'<div class="scrollpic">'+img(k)+'</div>'+(k==='hikae'?'':'<p class="legend">破線は、高い所の窓。互いちがいの線は、引き違いの戸。</p>'):docs[k]
 modal(p.name,body+'<div class="answers">'+(p.img||k==='photo'?button('zoom','拡大・縮小'):'')+button('ask:'+k,'みおに見せる','gold')+'</div>',true)
}
function redraw(){const y=scrollY;game.innerHTML=desk();scrollTo(0,y)}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function click(a){
 if(a.startsWith('ask:')){
 const k=a.slice(4),p=papers[k]
 if(p.none)st.none=true
 if(p.open&&!st.done){st.open=true;st.none=true}
 save();redraw()
 return say(p.say,p.open?button('lab','見取り図を使う','gold')+button('close','机に戻る'):undefined)
 }
 switch(a){
 case 'start':if(last>0)return modal('初めから読む','<p>第二章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));return draw(0)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':return draw(st.page+1)
 case 'prev':if(scenes[st.page]?.desk&&st.lab)st.lab=false;return draw(st.page-1)
 case 'home':return cover()
 case 'menu':return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':st.loud=!st.loud;save();$('.volume').outerHTML=volume();return sound()
 case 'close':return sheet.close()
 case 'zoom':$('.scrollpic').classList.toggle('bigpic');return
 case 'bigphoto':return modal('後ろからの写真','<div class="scrollpic">'+picture(3,true)+'</div>'+button('zoom','拡大・縮小'),true)
 case 'bigfront':return modal('正面の写真','<div class="scrollpic">'+picture(-1)+'</div>'+button('zoom','拡大・縮小'),true)
 case 'bighikae':return modal('引き取り控え','<div class="scrollpic">'+img('hikae')+'</div>'+button('zoom','拡大・縮小'),true)
 case 'none':
 if(st.none)return say(none.after)
 if(!['sho','chu','kou'].every(k=>st.seen.includes(k)))return say(none.early)
 st.none=true;save();redraw();return say(none.ok)
 case 'lab':st.lab=true;save();sheet.close();return draw(DESK)
 case 'pile':st.lab=false;return draw(DESK)
 case 'hint':case 'more':{
 const i=stage();st.hints[i]=a==='more'?Math.min(st.hints[i]+1,3):Math.max(st.hints[i],1);save()
 return say(tips[i][st.hints[i]-1],button('close','机に戻る','gold')+(st.hints[i]<3?button('more','もう少し聞く'):''))}
 case 'show':{
 const r=judge(new Set(st.gone),st.dir)
 if(r)return say(r,button('close','見取り図に戻る','gold'))
 st.done=true;st.lab=false;return draw(DESK+1)}
 case 'solved':return draw(DESK+1)
 case 'deskagain':st.lab=false;return draw(DESK)
 }
}
function handle(e){
 if(Date.now()<debounce)return
 const b=e.target.closest('button')
 if(b)return b.dataset.paper?paper(b.dataset.paper):b.dataset.act&&click(b.dataset.act)
 const m=e.target.closest('[data-k],[data-turn]')
 if(m){
 if(m.dataset.k){const k=m.dataset.k;st.gone=st.gone.includes(k)?st.gone.filter(x=>x!==k):[...st.gone,k]}
 else st.dir=DIRS[(DIRS.indexOf(st.dir)+1)%4]
 save();return redraw()
 }
 if(e.target.closest('.scrollpic'))return click('zoom')
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk'))advance()
}
game.onclick=sheet.onclick=handle
game.onpointerdown=e=>{down=[e.clientX,e.clientY]}
game.onpointercancel=()=>down=null
game.onpointerup=e=>{
 if(!down||st.page<0||scenes[st.page].desk)return
 const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){debounce=Date.now()+300;dx>0?draw(st.page-1):advance()}
}
document.addEventListener('keydown',e=>{
 const m=e.target.closest?.('[data-k],[data-turn]')
 if(m&&(e.key==='Enter'||e.key===' ')){e.preventDefault();return m.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 if($('dialog[open]')||e.repeat||st.page<0)return
 if(e.key==='ArrowLeft'&&!scenes[st.page].desk)draw(st.page-1)
 if(e.key==='ArrowRight')advance()
})
cover()
