import {scenes,DESK,ana,shots,box5,drawers,nodes,near,TIMES,WHATS,judge1,judge2,judge3,tips,stuck} from './plot.js?5'
import {at,tall} from './kawabe.js?2'
import {box as box4,none} from '../four/plot.js?5'
import {paper as paper4,slip,row,ring} from '../four/papers4.js?2'
import * as deck from '../three/deck.js?6'
import {memo} from '../memo.js'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-five-1',END=scenes.length-1
// 四章で開けた引き出しは、開いたまま始める
const opened=()=>{try{return JSON.parse(localStorage.getItem('yunagi-four-2')||'{}').open||[]}catch{return []}}
const fresh=()=>({page:-1,flip:{},why:{},path:['mae'],proof:{},time:{},what:{},ana:{},open:opened(),hint:{},done:0,loud:false})
let st=fresh(),down=null,debounce=0,pick=null,tab=5,zoom=null
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='',more='')=>'<button class="'+cl+'" data-act="'+act+'" '+more+'>'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
const mine=()=>scenes[st.page]?.desk||0

// 調査の箱。四章までの紙に、五章の紙を足す。[名前, 棚, 引き出し]
const box={...box5,...Object.fromEntries(Object.entries(box4).filter(([k])=>k!=='fuda').map(([k,[n,c,,d]])=>[k,[n,d?6:c,d]])),fudan:['直した札',4]}
const shown=k=>!box[k][2]||st.open.includes(box[k][2])
const photo=(k,rev=false,cls='')=>'<span class="foto '+(rev?'rev ':'')+cls+'"><img src="play/five/asa-'+k+'.webp?2" alt="'+(k==='d'?'川の下の段に立つ徳蔵さんの後ろ姿。右の肩につぎ当て。九四年二月三日、六時十六分の焼きこみ':shots[k].alt[rev?1:0])+'" draggable="false"></span>'
const when=k=>shots[k][st.flip[k]?'u':'t']
const tegami='<article class="paper hand"><p>二月三日、朝。</p><p>三十年、通りに背を向けて、ここに立ってきた。店をしまう前に、いつもの景色を二枚。</p><p>三好さんに呼ばれて、外でもう一枚。</p><p>魚屋の大きな時計には、数字がない。</p><p class="sign">理髪　湯浅</p></article>'
const five={
 uwasa:()=>'<article class="paper hand"><small>調査手帳　　町の聞き書き　小野寺</small><h3>二月三日の朝のこと</h3><p>前の晩、徳蔵さんと源一さんは、食堂でどなり合っていた。</p><p>床屋の湯浅さんの写真に、二人が写っていた。橋のほうへ歩く徳蔵さん。その後を、走る源一さん。</p><p>川の観測所の西野さんの写真に、下の段に立つ徳蔵さんが写っていた。</p></article>',
 sanmai:()=>'<div class="three5">'+['a','b','c'].map(k=>photo(k)).join('')+'</div>'+tegami,
 saku:()=>slip('工事のお知らせ','夕凪町役場　土木係　戸川','<p>二月三日（木）　午前六時から、六時半まで。</p><p>川べりの道を、二か所、柵で止めます。</p><p>一、食堂の裏と、魚屋の裏のあいだ。<br>二、下の段と、菓子店の裏のあいだ。</p>'),
 kansoku:()=>photo('d')+'<article class="paper hand"><small>夕凪川　観測所　　西野</small><p>水の高さを見るため、毎朝、同じ場所から写す。</p><p>二月三日。下の段に、食堂の徳蔵さん。一人だった。</p></article>',
 nohin:()=>slip('納品控え　二月三日（木）','魚屋　三好','<table>'+row('五時半','いわし、三箱。裏で受け取り')+row('六時五分','氷、四箱。表で受け取り。床屋の湯浅さんを呼んで、店先を一枚、撮ってもらう')+'</table><p class="rule4">川べりの柵は、六時から。役場の戸川さんより。からの台車は、店の中を通して、表へ返すこと。</p>'),
 kirikae2:()=>slip('放送　切りかえ簿','二月三日（木）','<table><tr><th>時刻</th><th>したこと</th><th>印</th></tr><tr><td>六時</td><td>朝のお知らせの線を、入れる</td><td>'+ring('げ')+'</td></tr><tr><td>六時二十分</td><td>切る</td><td>'+ring('ち')+'</td></tr></table><p class="rule4">きまり　線を入れた人は、切る人が来るまで、機械の前をはなれないこと。</p>'),
 fudan:()=>'<article class="plate"><small>展示　四十一</small><h3>四分間の放送</h3><p>平成六年四月十二日。会合のために、<b>小野寺　透</b>がつないだ声を、<b>黒澤澄江</b>が本物と思い、町へ流した。</p><p><b>早瀬千景</b>は、四分後に止めた。</p></article>',
 techo:()=>'<div class="techo"><small>手帳　　清水徳蔵</small><p>道が足りない</p></div>'
}
const paper=k=>five[k]?five[k]():paper4(k)

// 川べりの模型。on なら、場所を押して線を引ける。
function chizu(on,path=st.path){
 const last=path.at(-1),line=path.map(k=>at[k].join()).join(' ')
 return '<figure class="mokei kawabe" style="--wide:'+(1000/tall).toFixed(3)+'"><img src="play/five/kawabe.webp?2" alt="" draggable="false"><svg viewBox="0 0 1000 '+tall+'" role="group" aria-label="川べりと店の並びの模型"><polyline class="suji" points="'+line+'"/><polyline class="suji2" points="'+line+'"/>'+
 Object.entries(nodes).map(([k,n])=>{const [x,y]=at[k],i=path.lastIndexOf(k),w=n.length*33+22,dy=k==='shita'?-62:20
  return '<g class="fushi'+(i>=0?' on':'')+(k===last?' ima':'')+'"'+(on?' data-node="'+k+'" role="button" tabindex="0" aria-label="'+n+(i>=0?'。線の上':'')+'"':'')+'>'+(on?'<rect x="'+(x-Math.max(w/2,68))+'" y="'+(y-42)+'" width="'+Math.max(w,136)+'" height="112" fill="transparent"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="13"/><rect class="plate4" x="'+(x-w/2)+'" y="'+(y+dy)+'" width="'+w+'" height="44" rx="4"/><text x="'+x+'" y="'+(y+dy+34)+'">'+n+'</text></g>'}).join('')+'</svg></figure>'
}
// 時刻の帯。写真を裏返すと、印が動く。
const obi=(f=k=>when(k)[1])=>'<div class="obi" role="img" aria-label="時刻の順。'+Object.keys(shots).sort((a,b)=>f(a)-f(b)).map(k=>shots[k].name).join('、')+'"><i style="left:'+((60-44)/32*100)+'%"><small>六時</small></i>'+Object.keys(shots).map(k=>'<b class="p'+k+'" style="left:'+((f(k)-44)/32*100)+'%">'+shots[k].pin+'</b>').join('')+'</div>'
const good=k=>shots[k].right
const narabi=ks=>'<div class="narabi n'+ks.length+'">'+ks.map(k=>'<figure>'+photo(k,good(k))+'<figcaption>'+shots[k][good(k)?'u':'t'][0]+'<small>'+shots[k].name+'</small></figcaption></figure>').join('')+'</div>'
const ichinichi='<div class="toki paper"><h3>二月三日（木）</h3><div><b>七時</b><span>床屋で、髪を切る</span></div><i></i><div><b>四時</b><span>神社で、おにの役</span></div><i></i><div><b>五時</b><span>自分のお知らせを聞く</span></div></div>'
const still=k=>({memo:()=>memo(4,'黒澤源一'),sanmai:()=>'<div class="narabi n3">'+['a','b','c'].map(k=>'<figure>'+photo(k)+'</figure>').join('')+'</div>',
 futari:()=>'<div class="narabi n2">'+['a','b'].map(k=>'<figure>'+photo(k)+'<figcaption>'+shots[k].t[0]+'</figcaption></figure>').join('')+'</div>',
 narabi:()=>narabi(['b','c','a']),hashiru:()=>narabi(['b']),kansoku:()=>'<div class="narabi n1"><figure>'+photo('d')+'</figure></div>',mise:()=>narabi(['c']),sanmai5:()=>tegami,
 michi:()=>chizu(false,['mae','uoya','ura','shita']),ichinichi:()=>ichinichi}[k]||five[k])()

// 机
const names=a=>(a||[]).map(k=>box[k][0]).join('、')
const rows1=()=>obi()+Object.keys(shots).map(k=>'<div class="piece shot5"><button class="look5" data-flip="'+k+'" aria-label="'+shots[k].name+'の写真を裏返す">'+photo(k,st.flip[k])+'</button><div><strong>'+shots[k].name.replace('歩く','').replace('走る','')+'</strong><em aria-live="polite">'+when(k)[0]+'</em><span class="two5"><button data-flip="'+k+'">裏返す</button><button data-zoom="'+k+'">大きく</button></span><button data-why="'+k+'">'+(names(st.why[k])||'決め手は？')+'</button></div></div>').join('')
const rows2=()=>'<p class="michi5" aria-live="polite">'+st.path.map(k=>nodes[k]).join(' → ')+'</p><div class="piece role"><div><strong>決め手</strong><button class="wide4" data-proof="michi">'+(names(st.proof.michi)||'資料を二つ')+'</button></div></div>'
const rows3=()=>'<div class="paper yotei"><h3>二月三日（木）</h3>'+['x','y','z'].map(r=>'<div><button data-toki="'+r+'">'+(TIMES[st.time[r]]||'何時？')+'</button><button data-nani="'+r+'">'+(WHATS[st.what[r]]||'何をする？')+'</button><button class="saki" data-proof="'+r+'">'+(names(st.proof[r])||'決め手は？')+'</button></div>').join('')+'</div>'
const list=()=>[rows1,rows2,rows3][mine()-1]()
function desk(n){
 return '<main class="desk two three four five">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+['三枚の写真は、正しい向き？','徳蔵さんは、どこを通った？','徳蔵さんの、この日の予定は？'][n-1]+'</h2><p>'+['写真ごとに、決め手になる資料を一つ。','六時十二分、魚屋の前から。六時十六分、下の段まで。','二月三日の、三つの予定をうめる。'][n-1]+'</p></div>'+
 '<div class="board'+(n===2?' yoko5':' solo')+'">'+(n===2?'<div id="chizu">'+chizu(true)+'</div>':'')+'<div class="rows r'+n+'" id="rows">'+list()+'</div></div>'+
 '<div class="tools4">'+button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn')+button('offer','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done>=n?button('solved','解決後へ','gold'):'')+'</div></section></main>'
}
const redo=()=>{save();const r=$('#rows');if(r)r.innerHTML=list();const c=$('#chizu');if(c)c.innerHTML=chizu(true)}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 const g=DESK.findIndex((d,i)=>n>d&&st.done<=i);if(g>=0)n=DESK[g]
 if(sheet.open)sheet.close()
 st.page=n;down=null;pick=null;save()
 const s=scenes[n];deck.stop(0);if(st.loud)deck.scene(n===0||s.end?'lake':'')
 if(s.desk===4)game.innerHTML='<main class="desk two three four five">'+art(15)+bar()+matome(ana,st.ana,st.done>=4,button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn'))+'</main>'
 else if(s.desk)game.innerHTML=desk(s.desk)
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第五章　追いかけた人　了</small><h2>一人で歩いた人は、<br>どの道を、<br>さがしていたのか。</h2><p>第五章　了</p>'+button('deskagain','机を見直す','cta')+button('home','表紙へ','line')+'</div></main>'
 else{
  const item=s.still?still(s.still):''
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two three four five">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+s.name+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第五章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0)
}
function cover(){
 last=st.page;deck.stop(0);deck.hush();st.page=-1;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2 h5">追いかけた人</h1><p>写真に、二人が写っていた。</p></div><div class="begin"><div>第五章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>一〜四章の資料も使います。箱に入っています。　<a href="ch4.html">第四章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=(wide?'wide':'')+' five';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')
const cap=()=>pick?.list==='why'?1:2
const chosen=()=>pick?.list?(st[pick.list][pick.id]??=[]):[]
function openBox(){
 const keys=Object.keys(box).filter(k=>box[k][1]===tab&&shown(k)),c=chosen()
 modal('調査の箱'+(pick?'　決め手を選ぶ':''),(pick?'<p class="picking">『'+pick.title+'』　'+(c.length?names(c):cap()===1?'一つ':'二つまで')+'</p>':'')+
 '<div class="tabs4">'+[5,1,2,3,4,6].map(n=>'<button data-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+(n===6?'書庫':n===5?'新しい':' 一二三四'[n]+'章')+'</button>').join('')+'</div><div class="files">'+keys.map(k=>'<button data-open="'+k+'" class="'+(c.includes(k)?'in':'')+'">'+box[k][0]+'</button>').join('')+(tab===6?button('shoko',keys.length?'ほかの引き出しを開ける':'書庫の引き出しを開ける','more4'):'')+'</div>'+(pick?'<div class="answers">'+button('close','これでよい','gold')+'</div>':''),true)
}
const inside=n=>Object.keys(box).filter(k=>box[k][2]===n)
function shoko(){
 modal('書庫','<p class="ask4">小野寺「どなたの引き出しを、開けましょうか」</p><div class="hikis">'+drawers.map(n=>{const k=inside(n),on=st.open.includes(n);return '<button data-hiki="'+n+'" class="'+(on?'on':'')+'" aria-label="'+n+'の引き出し'+(on?'。開けた':'')+'"><b>'+n+'</b>'+(on?'<small>'+(k.length>1?k.length+'枚':k.length?box[k[0]][0]:'空')+'</small>':'')+'</button>'}).join('')+'</div>',true)
}
function hiku(n){
 const k=inside(n);if(!st.open.includes(n))st.open.push(n);save()
 if(!k.length)return say(none,button('shoko','書庫に戻る','gold')+button('close','机に戻る'))
 if(k.length===1)return openPaper(k[0])
 modal(n+'の引き出し','<div class="files">'+k.map(x=>'<button data-open="'+x+'">'+box[x][0]+'</button>').join('')+'</div><div class="answers">'+button('shoko','書庫に戻る')+'</div>',true)
}
function openPaper(k){
 tab=box[k][1];if(k==='kirikae2'&&!st.open.includes(k)){st.open.push(k);save()}
 const c=chosen(),on=c.includes(k),full=!on&&c.length>=cap()&&cap()>1
 modal(box[k][0],'<div class="leaf4">'+paper(k)+'</div><div class="answers">'+(k==='kirikae'?button('mekuru','前のページをめくる','line5'):'')+button('box',pick?'箱に戻る':'箱を見る')+(tab===6?button('shoko','書庫を見る'):'')+(pick?button('take',on?'決め手から外す':full?'二つ選んである':'決め手にする','gold','data-k="'+k+'"'+(full?' disabled':'')):'')+'</div>',true)
}
function big(k){
 zoom=k;modal(shots[k].name,'<div class="leaf4 big5">'+photo(k,st.flip[k])+'<p>'+when(k)[0]+'</p></div><div class="answers">'+button('flipbig','裏返す')+button('close','机に戻る','gold')+'</div>',true)
}
// くるりと返す動き
function turn(k){
 st.flip[k]=!st.flip[k];save()
 if(sheet.open)return big(k)
 const r=$('#rows');r.innerHTML=list();$('[data-flip="'+k+'"] .foto')?.classList.add('kururi');$('.two5 [data-flip="'+k+'"]')?.focus({preventScroll:true})
}
function step(k){
 const p=st.path,i=p.indexOf(k)
 if(i>=0)p.length=i+1
 else if(near(p.at(-1),k))p.push(k)
 else return say(['私','『'+nodes[p.at(-1)]+'』から『'+nodes[k]+'』へは、一度に行けない。となりの場所から、つなごう。'])
 redo();$('[data-node="'+k+'"]')?.focus({preventScroll:true})
}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>第五章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));st.open=opened();draw(0)}
function click(a,b){
 switch(a){
 case 'loudstart':return begin(true)
 case 'start':return begin(false)
 case 'fresh':{const l=st.loud;st=fresh();st.loud=l;return draw(0)}
 case 'resume':return draw(last)
 case 'next':case 'solved':return draw(st.page+1)
 case 'prev':return draw(st.page-1)
 case 'home':return cover()
 case 'menu':return modal('水底の迷子放送','<p>画面をタップ、または左へなぞると進み、右へなぞると戻ります。</p><p>進み具合はこのブラウザに保存します。</p>'+button('home','表紙に戻る','gold'))
 case 'volume':st.loud=!st.loud;save();$('.volume').outerHTML=volume();if(st.loud){deck.unlock();if(st.page===0||scenes[st.page]?.end)deck.scene('lake')}else deck.hush();return
 case 'close':pick=null;sheet.close();return redo()
 case 'box':return openBox()
 case 'shoko':return shoko()
 case 'mekuru':return openPaper('kirikae2')
 case 'flipbig':return turn(zoom)
 case 'take':{const c=chosen(),k=b.dataset.k,i=c.indexOf(k);if(i>=0)c.splice(i,1);else if(cap()===1)c.splice(0,1,k);else if(c.length<2)c.push(k);save();return openBox()}
 case 'offer':{const n=mine(),r=[judge1,judge2,judge3][n-1](st);if(r)return say(r);st.done=Math.max(st.done,n);return draw(st.page+1)}
 case 'hint':case 'more':{const k=stuck(st,mine());st.hint[k]=a==='more'?Math.min((st.hint[k]||1)+1,3):st.hint[k]||1;save();return say(tips[k][st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<3?button('more','もう少し聞く'):''))}
 case 'mato':{const r=hantei(ana,st.ana);if(r)return say(r);st.done=4;return draw(st.page+1)}
 case 'mhint':case 'mmore':{const k=nayami(ana,st.ana),t=ana.tips[k];st.hint[k]=a==='mmore'?Math.min((st.hint[k]||1)+1,t.length):st.hint[k]||1;save();return say(t[st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<t.length?button('mmore','もう少し聞く'):''))}
 case 'deskagain':return draw(DESK[0])
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const g=e.target.closest('[data-node]');if(g)return step(g.dataset.node)
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if(d.flip)return turn(d.flip)
  if(d.zoom)return big(d.zoom)
  if(d.why||d.proof){const id=d.why||d.proof;pick={list:d.why?'why':'proof',id,title:d.why?shots[id].name:id==='michi'?'通った道':WHATS[st.what[id]]||'この予定'};return openBox()}
  if(d.toki||d.nani){const D=d.toki?TIMES:WHATS,a=d.toki?'time':'what',id=d.toki||d.nani;pick={id,at:a};return modal(d.toki?'何時？':'何をする？','<div class="files">'+Object.entries(D).map(([k,n])=>'<button data-set5="'+k+'" class="'+(st[a][id]===k?'in':'')+'">'+n+'</button>').join('')+'</div>')}
  if(d.set5){st[pick.at][pick.id]=d.set5;pick=null;sheet.close();return redo()}
  if(d.ana){pick={id:d.ana,ana:1};return modal('空らん',goban(ana,d.ana,st.ana[d.ana]))}
  if(d.goban){const k=pick.id;st.ana[k]=d.goban;pick=null;save();sheet.close();$('#ana').innerHTML=bun(ana,st.ana);return $('[data-ana="'+k+'"]')?.focus({preventScroll:true})}
  if(d.hiki)return hiku(d.hiki)
  if(d.tab){tab=+d.tab;return openBox()}
  if(d.open)return openPaper(d.open)
  return d.act&&click(d.act,b)
 }
 if(e.target.closest('a'))return
 if(game.contains(e.target)&&!e.target.closest('header, .controls, .desk'))advance()
}
game.onclick=sheet.onclick=handle
sheet.addEventListener('close',()=>{if(!sheet.open){pick=null;redo()}})
game.onkeydown=e=>{if(e.target.closest?.('[data-node]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();handle(e)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)deck.hush()})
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
