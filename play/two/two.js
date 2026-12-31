import {scenes,DESK,plans,pages,pivot,tips,judge} from './plot.js'
import {sketch,view,DIRS} from './hall.js'
import {picture} from '../film.js'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),audio=$('#track'),key='yunagi-two-2',END=scenes.length-1
const fresh=()=>({page:-1,out:[],leaf:0,open:false,lab:false,gone:[],dir:'西',hints:[0,0,0],done:false,loud:false})
let st=fresh(),down=null,debounce=0
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
const art=(n,cls='bg',alt='')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="'+alt+'" draggable="false"></picture>'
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
 nittei:'<article class="paper form"><h3>建物取りこわし日程</h3><small>平成六年　夕凪町役場</small><table class="days"><tr><td>中学校　体育館</td><td>六月二十日</td></tr><tr><td>公民館　ホール</td><td>七月十五日</td></tr><tr><td>小学校　体育館</td><td>八月五日</td></tr><tr><td>駐在所</td><td>八月二十四日</td></tr><tr><td>町民集会所</td><td>八月三十一日</td></tr><tr><td>役場</td><td>九月三十日</td></tr></table></article>',
 kairan:'<article class="paper hand"><h3>回覧　夏祭りのお知らせ</h3><small>七月二十八日</small><p>一、店は、菓子、金魚、食堂のほか。</p><p>一、盆踊りの輪は、石灰で大きく描きます。ことしは、みんなで一つの輪になりましょう。</p><p>一、浴衣でどうぞ。</p></article>',
 neko:'<article class="paper hand"><h3>ねこを さがしています</h3><p>なまえは しろ。みみの さきだけ くろいです。</p><p>ゆうがた、しょくどうの にわに よく きます。</p><p>ひっこしの日までに、みつけたいです。</p></article>',
 suido:'<article class="paper form"><h3>水道と電気を止める日</h3><small>夕凪町役場</small><p>八月三十一日　正午</p><p>井戸は、さいごの日まで使えます。</p></article>',
 log:'<article class="paper form"><h3>町民集会所　利用簿</h3><table><tr><th>日</th><td>八月十七日（水）</td></tr><tr><th>用件</th><td>のこりの建具、店の棚の引き取り</td></tr><tr><th>時間</th><td>午前九時から正午まで<br>→ 夕方まで延ばす</td></tr><tr><th>控え</th><td>運び出す前に、店の形に並べて見たいとの申し出。子ども大ぜい。湯、使う。</td></tr><tr><th>鍵</th><td><b class="maru">と</b></td></tr></table></article>',
 news:'<article class="paper news"><small>夕凪新聞　　平成六年二月七日</small><h3>清水徳蔵さん死去</h3><p>三日早朝、川ぞいで倒れているのが見つかった。食堂を営み、移転する店のまとめ役だった。</p><h3>移転の同意書、六日に届く</h3><p>清水さん本人の判がある同意書を、六日、家族が役場へ届けた。</p></article>'
}
const leaf=k=>pages.find(p=>p.k===k)
const img=p=>'<img class="sheetimg" src="play/two/'+p.img+'.webp" alt="'+p.alt+'" draggable="false">'
const cross='<svg class="cross" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M18 20Q50 48 84 82"/><path pathLength="1" d="M82 17Q52 50 17 84"/></svg>'
function still(k){
 if(k==='both')return '<div class="pair"><div class="print">'+picture(3,true)+'</div>'+docs.gogai.replace(/<p>.*<\/p>/,'')+'</div>'
 if(k==='photo')return '<button class="print" data-act="bigphoto">'+picture(3,true)+'</button>'
 if(k==='hall')return '<div class="paper hallpaper">'+sketch(new Set('いろ'),'東',false)+'</div>'
 if(k==='hikae')return '<button class="paper hikae" data-act="bighikae">'+img(leaf('hikae'))+'</button>'
 return docs[k]
}
const lost=()=>st.out.length===3,stage=()=>st.open?2:lost()?1:0
function desk(){
 if(st.lab)return lab()
 const sheetOf=k=>'<button class="scrap s-'+k+(st.out.includes(k)?' out':'')+'" data-plan="'+k+'" aria-label="'+plans[k].name+(st.out.includes(k)?'。ちがった':'')+'"><img src="play/two/'+plans[k].img+'.webp" alt="" draggable="false">'+(st.out.includes(k)?cross:'')+'</button>'
 return '<main class="desk two">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+(lost()?'三つとも、ちがう。<br>では、どこで？':'この祭りは、どの建物で開かれた？')+'</h2><p>'+(lost()?'':'写真と図面の、四つの壁を見くらべよう。')+'</p></div>'+
 '<div class="spread"><div>'+sheetOf('sho')+'<button class="scrap photos" data-act="photos">'+picture(-1)+picture(3)+'<b>祭りの写真</b></button></div><div>'+sheetOf('chu')+sheetOf('kou')+'<button class="binder" data-act="binder"><i></i><span>町の書類<small>平成六年　夏</small></span></button></div></div>'+
 '<div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done?button('solved','解決後へ','gold'):st.open?button('lab','見取り図を使う','gold'):'')+'</div></section></main>'
}
function lab(){
 const g=new Set(st.gone)
 return '<main class="desk two">'+art(15)+bar()+'<section class="bench work"><div class="ask"><h2>お祭りの日の、集会所の形は？</h2><p>赤い印を押すと外れる。人を押すと向きが変わる。</p></div>'+
 '<div class="paper hallpaper">'+sketch(g,st.dir)+'</div>'+
 '<div class="compare"><figure>'+view(g,st.dir)+'<figcaption>ここから見ると</figcaption></figure><button data-act="bigfront"><span class="print">'+picture(-1)+'</span><b>正面の写真</b></button></div>'+
 '<div class="consult">'+button('pile','机に戻る')+button('hint','二人に聞く')+button('show','みおに見せる','gold')+'</div></section></main>'
}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 if(n>DESK&&!st.done)return
 if(sheet.open)sheet.close()
 st.page=n;down=null;save()
 const s=scenes[n]
 if(s.desk)game.innerHTML=desk()
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第二章　ないはずの祭り　了</small><h2>徳蔵さんは、ほんとうに<br>同意していたのか。</h2><p>第二章　了</p>'+button('three','第三章へ','cta')+button('deskagain','机を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
 const item=s.still?still(s.still):''
 game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two">'+art(s.art,'bg',s.alt)+bar()+(item?'<div class="still">'+item+'</div>':'')+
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
const both=()=>'<p>正面の写真</p>'+picture(-1)+'<p>後ろからの写真</p>'+picture(3,true)
function plan(k){
 const p=plans[k],out=st.out.includes(k)
 modal(p.name,'<div class="scrollpic one">'+img(p)+'</div><div class="mini2">'+picture(-1)+picture(3,true)+'</div><div class="answers">'+button('zoom','拡大・縮小')+(out?button('again:'+k,'ちがう所を聞く'):button('pick:'+k,'ここだと思う','gold'))+'</div>',true)
}
function binder(n){
 st.leaf=(n+pages.length)%pages.length;save()
 const p=pages[st.leaf]
 modal('町の書類　'+(st.leaf+1)+' ／ '+pages.length,'<div class="leaf">'+(p.img?'<div class="scrollpic">'+img(p)+'</div>':docs[p.k])+'</div><div class="answers turn">'+button('leafback','前へ')+button('tell','みおに見せる','gold')+button('leafnext','めくる')+(p.img?button('zoom','拡大・縮小'):'')+'</div>',true)
}
function redraw(){const y=scrollY;game.innerHTML=desk();scrollTo(0,y)}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function click(a){
 const [act,k]=a.split(':')
 if(act==='again')return say(plans[k].say)
 if(act==='pick'){
 st.out.push(k);save();redraw()
 return say(plans[k].say,lost()?button('pivot','三つとも……','gold'):undefined)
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
 case 'three':location.href='ch3.html';return
 case 'close':return sheet.close()
 case 'zoom':$('.scrollpic').classList.toggle('bigpic');return
 case 'bigphoto':return modal('後ろからの写真','<div class="scrollpic">'+picture(3,true)+'</div>'+button('zoom','拡大・縮小'),true)
 case 'bigfront':return modal('正面の写真','<div class="scrollpic">'+picture(-1)+'</div>'+button('zoom','拡大・縮小'),true)
 case 'bighikae':return modal('引き取り控え','<div class="scrollpic">'+img(leaf('hikae'))+'</div>'+button('zoom','拡大・縮小'),true)
 case 'pivot':return say(pivot)
 case 'photos':return modal('祭りの写真','<div class="scrollpic pair2">'+both()+'</div>'+button('zoom','拡大・縮小'),true)
 case 'binder':return binder(st.leaf)
 case 'leafnext':return binder(st.leaf+1)
 case 'leafback':return binder(st.leaf-1)
 case 'tell':{
 const p=pages[st.leaf],before=lost()
 if(p.out)st.out=Object.keys(plans)
 if(p.open&&!st.done)st.open=true
 save();redraw()
 return say(p.say,p.open?button('lab','見取り図を使う','gold')+button('close','机に戻る'):p.out&&!before?button('pivot','三つとも……','gold'):button('binder','つづりに戻る','gold')+button('close','机に戻る'))}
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
 if(b)return b.dataset.plan?plan(b.dataset.plan):b.dataset.act&&click(b.dataset.act)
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
