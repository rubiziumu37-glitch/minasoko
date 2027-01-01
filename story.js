import {flow,scenes,notes,tips,reply} from './play/plot.js?6'
import {memo} from './play/memo.js'
import {album,picture,viewer} from './play/film.js'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),audio=$('#track')
const key='yunagi-lens-3'
const beside=(n,step=1)=>flow[flow.indexOf(n)+step]??-1
const past=(n,mark)=>flow.indexOf(n)>flow.indexOf(mark)
let page=-1,loud=false,choice=-1,hints=0,done=false,down=null,debounce=0
let saved={}
try{saved=JSON.parse(localStorage.getItem(key))||{};loud=!!saved.loud}catch{}
const save=()=>{if(page>=0)saved={page,choice,hints,done,loud};else saved.loud=loud
 try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
const number=i=>'0'+(i+1)
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
function art(n,cls='bg'){
 return '<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
}
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
function stop(){audio.pause();audio.onended=audio.ontimeupdate=null;audio.removeAttribute('src');audio.load()}
function play(id){
 stop()
 if(!loud||!id)return
 audio.src='play/'+id+'.mp3'
 audio.volume=id==='rec'?1:.38
 const cap=$('#voice')
 if(cap&&id==='rec'){
 const parts=['［短い電子音。かすかな雑音］','「迷子のお知らせです。','早瀬みおさん、早瀬みおさん。','この放送をお聞きでしたら、','お迎えに来てください」']
 audio.ontimeupdate=()=>{cap.textContent=parts[[1.1,4.8,11.7,15.85].filter(t=>audio.currentTime>=t).length]}
 audio.onended=()=>{cap.textContent=scenes[7][2]}
 }
 audio.play().catch(()=>{if(cap?.isConnected)cap.textContent=scenes[7][2]})
}
function sound(){play(page===7?'rec':[0,1].includes(page)?'lake':[11,14,17,19,23].includes(page)?'paper':null)}
function cover(){
 page=-1;stop()
 game.innerHTML='<main class="cover">'+art(1)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">夏の特別展　／　音の記録</div><h1>水底の<span>迷子放送</span></h1><p>一度も行ったことのない、私の故郷。</p></div><div class="begin"><div>第一章　シャッターの向こう側</div>'+button('start','物語を始める','cta')+(saved.page>=0?button('resume',saved.done?'調査の続きへ':'続きから','line'):'')+'<small>字幕あり　・　印刷不要</small></div></main>'
}
const caption=(name,line)=>'<div class="speech"><strong>'+name+'</strong><p '+(page===7?'id="voice"':'')+'>'+line+'</p></div>'
const backside=()=>'<article class="reverse"><small>平成六年八月十七日　　時計の前で</small><p>'+notes[0]+'</p><p>'+notes[1]+'</p></article>'
const father=()=>'<div class="print">'+picture(-1)+'</div>'
function still(){
 if(page===14)return backside()
 if(page===42)return memo(1)
 if(page===38)return positions()
 if(page===21)return '<div class="explain"><h2>時計の前で　／　八月十七日</h2><div>'+father()+'<button class="print" data-act="matched" aria-label="二枚を見比べる">'+picture(3)+'</button></div><p>白い波の帯と、男の子の左手にある<br>白い輪の水風船が一致する。</p><p class="times">写真の時計　午後五時<br>迷子の放送　午後五時</p></div>'
 if(page===23)return '<button class="print reveal" data-act="full">'+picture(3,true)+'<small>写真を拡大</small></button>'
 if(page===11||page===13)return button(page===13?'act':'big',father(),'loose')
 return ''
}
function positions(){
 return '<figure class="sketch"><figcaption>調査手帳　／　撮影した位置</figcaption>'+
 '<div class="wall"><span>壁の時計</span></div>'+
 '<div class="person"><b>写真を撮った人</b><small>正面から一枚</small></div>'+
 '<div class="between"><i></i><b>みおと千景</b><i></i></div>'+
 '<div class="person"><b>その人の娘</b><small>後ろから六枚</small></div>'+
 '<span class="side">放送卓</span></figure>'
}
function desk(){
 return '<main class="desk">'+art(15)+bar()+'<section class="workspace"><div class="ask"><h2>母の手を握ったのは、何時？</h2><p>正面の写真と同じ瞬間を、<br>後ろから撮った一枚を探そう。</p></div><div class="things">'+
 button('father',picture(-1)+'<span>写真と裏書</span>','object')+
 button('record',art(6,'thumb')+'<span>放送の控え</span>','object')+
 button('book','<b>調査手帳</b><span>位置と証言</span>','memo')+
 '</div><div class="album"><h3>カメラを借りた日　<span>後ろから撮った六枚</span></h3>'+album(choice)+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(done?button('solved','解決後へ'):choice>=0?button('offer',number(choice)+' を見せる','gold'):'')+'</div></section></main>'
}
const must=[6,13,17,22]
function draw(n){
 if(n<0)return cover()
 if(!flow.includes(n)||past(n,19)&&!done)return
 if(sheet.open)sheet.close()
 page=n;stop();save();down=null
 let [id,name,line,op]=scenes[n]
 if(n===19)game.innerHTML=desk()
 else if(n===25)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第一章　シャッターの向こう側　了</small><h2>中止の記録と、この写真。<br>両方とも、本当だとしたら？</h2><p>第一章　了</p>'+button('two','第二章へ','cta')+button('desk','写真を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
 const special=must.includes(n),item=still()
 const next=n===38?'机の写真を調べる':n===20?'時計と控えを比べる':n===24?'第一章を終える':'次へ'
 const label=n===7?'放送を聴き直す':n===11?'写真を拡大':''
 game.innerHTML='<main class="scene step'+n+(item?' exhibit':'')+(special?' action':'')+(id===null?' prelude':'')+'">'+(id===null?'':art(id))+bar()+
 (item?'<div class="still">'+item+'</div>':'')+
 (special&&n!==13?button('act','<i></i><span>'+op+'</span>','target'):'')+
 '<footer>'+caption(name,line)+'<div class="controls">'+button('prev',n!==flow[0]?'戻る':'表紙')+
 (label?button(n===7?'again':'big',label,'aux'):'')+
 (n===flow[0]?'<small>タップ・左右スワイプ</small>':'')+
 button(special?'act':'next',special?(n===13?'写真を裏返す':op):next,special?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0);sound()
 if(scenes[beside(n)]?.[0]!=null){const pre=new Image();pre.src='art/'+(matchMedia('(orientation:portrait)').matches?'v':'h')+scenes[beside(n)][0]+'.webp'}
}
function modal(title,html,wide=false){
 sheet.className=wide?'wide':''
 sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
function dialog(who,s,face,buttons){
 modal(who,art(face,'portrait')+'<p>'+s+'</p><div class="answers">'+buttons+'</div>')
}
function offer(){
 dialog('みお','「正面の写真と同じ瞬間に撮ったのは、この一枚ですか？」<div class="print">'+picture(choice)+'</div>',16,button('confirm','「はい、'+number(choice)+' 番です」','gold')+button('close','「もう少し調べます」'))
}
function talk(){
 const [who,s]=tips[hints-1]
 dialog(who,s,who==='みお'?16:5,button('close','机に戻る','gold')+(hints<3?button('more','もう少し聞く'):''))
}
function advance(){if(page>=0&&page!==25&&page!==19&&!must.includes(page))draw(beside(page))}
function back(){if(page>=0)draw(beside(page,-1))}
function click(a){
 switch(a){
 case 'start':if(saved.page>=0&&saved.page!==flow[0])return modal('初めから読む','<p>第一章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));break
 case 'resume':({choice,hints,done}=saved);return draw(saved.page)
 case 'next':return advance()
 case 'prev':return back()
 case 'act':if(must.includes(page))draw(beside(page));return
 case 'menu':return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。白い輪が出たら、その場所か下の金色のボタンを押してください。</p><p>音声は字幕でも読めます。進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'home':sheet.close();return cover()
 case 'volume':case 'again':
 loud=a==='again'||!loud;save();$('.volume').outerHTML=volume()
 if(page===7)$('#voice').textContent=scenes[7][2]
 return sound()
 case 'close':return sheet.close()
 case 'father':case 'big':return modal('時計の前で　／　正面の写真','<div class="scrollpic">'+picture(-1)+'</div>'+button('zoom','拡大・縮小')+(past(page,12)?button('flip','裏返す','gold'):''),true)
 case 'flip':return modal('写真の裏書',backside()+button('father','表に戻す','gold'))
 case 'record':return modal('町内放送の控え','<article class="record"><b>平成六年八月十七日</b><p>迷子のお知らせ　午後五時ちょうど<br>放送係　早瀬 千景</p><p>この日、子どもの名前を呼んだ放送はこの一度だけ。</p></article><audio controls src="play/rec.mp3"></audio><p>'+scenes[7][2]+'</p>')
 case 'book':return modal('調査手帳','<h3>母の手を握ったのは、何時？</h3><p>正面の写真には時計が写っていない。反対側から同じ瞬間を撮った一枚を探し、そこに写る時計と放送の控えを比べる。</p>'+positions()+'<h3>写真を撮った人の、娘さんの話</h3><p>「あの日は、父のいる方へ六回シャッターを切ったんです。一度だけ、父と『せーの』って。どれがその一枚だったかな」</p><h3>みおの話</h3><p>「放送で名前を呼ばれたとき、母の手を握っていたんです」</p><p>※ 六枚の番号は展示順。撮影順は不明。</p>'+button('close','写真を調べる','gold'))
 case 'zoom':$('.scrollpic').classList.toggle('bigpic');return
 case 'hint':hints=Math.max(hints,1);save();return talk()
 case 'more':hints=Math.min(hints+1,3);save();return talk()
 case 'offer':return offer()
 case 'confirm':if(choice===3){done=true;return draw(20)}
 return dialog('みお',reply(choice),11,button('compare','並べて見直す','gold')+button('close','机に戻る'))
 case 'compare':sheet.close();return showPhoto(choice,true)
 case 'two':location.href='ch2.html';return
 case 'desk':return draw(19)
 case 'solved':return draw(20)
 case 'matched':return viewer(3,null,true)
 case 'full':return viewer('full')
 case 'fresh':break
 default:return
 }
 choice=-1;done=false;hints=0;draw(flow[0])
}
function showPhoto(i,compare=false){viewer(i,j=>{choice=j;draw(19);offer()},compare)}
function handle(e){
 if(Date.now()<debounce)return
 const b=e.target.closest('button')
 if(b){
 if(b.dataset.film!=null)return showPhoto(+b.dataset.film)
 return click(b.dataset.act)
 }
 if(game.contains(e.target)&&!e.target.closest('header, .controls'))advance()
}
game.onclick=sheet.onclick=handle
sheet.onclose=()=>{sheet.querySelector('audio')?.pause()}
game.onpointerdown=e=>{down=[e.clientX,e.clientY]}
game.onpointercancel=()=>down=null
game.onpointerup=e=>{
 if(!down||page===19||page<0)return
 const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){debounce=Date.now()+300;dx>0?back():advance()}
}
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.repeat)return
 if(e.key==='ArrowLeft')back()
 if(e.key==='ArrowRight')advance()
})
cover()
