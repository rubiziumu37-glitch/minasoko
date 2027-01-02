import {scenes,DESK,ana,negai,PLACES,TIMES,PLOTS,SHOPS,JI,nodes,near,judge1,judge2,judge3,tips,stuck} from './plot.js?2'
import {at,tall,mise} from './atarashii.js?1'
import {drawers} from '../five/plot.js?5'
import {none} from '../four/plot.js?6'
import {box,paper,six} from './papers6.js?2'
import {nidai,futatsu} from '../shiryo/okuri.js?1'
import * as deck from '../three/deck.js?6'
import {bun,matome,goban,judge as hantei,nayami} from '../matome.js?2'
const $=s=>document.querySelector(s),game=$('#game'),sheet=$('#sheet'),key='yunagi-six-1',END=scenes.length-1
// 五章までに開けた引き出しは、開いたまま始める
const yomu=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')}catch{return {}}}
const opened=()=>[...new Set([...(yomu('yunagi-four-2').open||[]),...(yomu('yunagi-five-1').open||[]),'kirikae2'])]
const fresh=()=>({page:-1,place:{},time:{},why:{},oki:{},ji:'asa',kasane:false,zu:'',michi:{},ana:{},open:opened(),hint:{},done:0,loud:false})
let st=fresh(),down=null,debounce=0,pick=null,nara=null,tab=7,till=0
try{st={...st,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let last=st.page
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const button=(act,txt,cl='',more='')=>'<button class="'+cl+'" data-act="'+act+'" '+more+'>'+txt+'</button>'
const art=(n,cls='bg')=>'<picture class="'+cls+'"><source media="(orientation:portrait)" srcset="art/v'+n+'.webp"><img src="art/h'+n+'.webp" alt="" draggable="false"></picture>'
const stamp='<span class="seal">夕凪<br>資料</span>'
const volume=()=>button('volume','<i class="waves"><i></i><i></i><i></i><i></i><i></i></i><span>'+(st.loud?'音あり':'音なし')+'</span>','volume')
const bar=()=>'<header>'+button('menu','<i class="bars"></i>メニュー')+volume()+'</header>'
const mine=()=>scenes[st.page]?.desk||0

const shown=k=>!box[k][2]||st.open.includes(box[k][2])

// 引っこし先の町。絵の上に、店、札、線を重ねる。
const fuda=(x,y,t,cl='')=>{const w=t.length*33+22;return '<g class="'+cl+'"><rect class="plate4" x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="44" rx="4"/><text x="'+x+'" y="'+(y+34)+'">'+t+'</text></g>'}
const waku=(imgs,svg,cl='',label='')=>'<figure class="mokei machi6 '+cl+'" style="--wide:'+(1000/tall).toFixed(3)+'">'+imgs+'<svg viewBox="0 0 1000 '+tall+'" role="group" aria-label="'+label+'">'+svg+'</svg></figure>'
const e=(f,c='')=>'<img src="play/six/'+f+'.webp?1" alt="" class="'+c+'" draggable="false">'
const sumi=fuda(at.niwa[0],at.niwa[1]-20,'空き地','ji0')+fuda(at.ni[0],at.ni[1]-60,'荷の口','ji0')+fuda(at.michi_h[0],at.michi_h[1]-6,'家への小道','ji0')
const mieru=(p,x)=>{const k=p+'-'+(['ko','otsu'].includes(x)?'s':'n'),m=mise[k],[ax,ay]=at[x];return '<img class="mise6" src="play/six/mise-'+k+'.webp?1" alt="" draggable="false" style="left:'+((ax+m.x)/10)+'%;top:'+((ay+m.y)/tall*100)+'%;width:'+(m.w/10)+'%">'}
function okiba(on){
 return waku(e('sara')+Object.keys(PLOTS).filter(x=>st.oki[x]).map(x=>mieru(st.oki[x],x)).join(''),sumi+Object.entries(PLOTS).map(([x,t])=>{const [a,b]=at[x],n=st.oki[x]?t+'　'+SHOPS[st.oki[x]]:t;return '<g class="tochi'+(st.oki[x]?' on':'')+'"'+(on?' data-tochi="'+x+'" role="button" tabindex="0" aria-label="'+t+'の土地。'+(st.oki[x]?SHOPS[st.oki[x]]:'まだ、空いている')+'"':'')+'><rect x="'+(a-105)+'" y="'+(b-85)+'" width="210" height="175" fill="transparent"/>'+fuda(a,b+(st.oki[x]?22:-20),n)+'</g>'}).join(''),'','引っこし先の町の模型。四つの土地')
}
const kakomi=p=>'<path d="M'+[0,1,2,3].map(j=>at[p+j].join(' ')).join('L')+'Z"/>'
const senmi=p=>p.length>1?'<polyline class="suji" points="'+p.map(k=>at[k].join()).join(' ')+'"/><polyline class="suji2" points="'+p.map(k=>at[k].join()).join(' ')+'"/>':''
function tokei6(on,ji=st.ji,kasane=st.kasane,ps=[st.michi[st.ji]||[]]){
 const p=ps[0]||[],last=p.at(-1)
 return waku(['asa','hiru','yu'].map(j=>e(j,'sora'+(j===ji?' ima':''))).join(''),(kasane?'<g class="kasane6">'+Object.keys(PLOTS).map(kakomi).join('')+[0,1,2,3,4,5,6,7].map(i=>kakomi('t'+i)).join('')+'</g>':'')+ps.map(senmi).join('')+
 (on?Object.entries(nodes).map(([k,n])=>{const [x,y]=at[k],w=n.length*33+22,i=p.includes(k);return '<g class="fushi'+(i?' on':'')+(k===last?' ima':'')+'" data-node="'+k+'" role="button" tabindex="0" aria-label="'+n+(i?'。線の上':'')+'"><rect x="'+(x-Math.max(w/2,60))+'" y="'+(y-40)+'" width="'+Math.max(w,120)+'" height="104" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="13"/>'+fuda(x,y+16,n)+'</g>'}).join(''):''),on&&kasane?'kasanari':'','引っこし先の町。'+JI[ji][0])
}
const hari=j=>'<svg class="hari" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/>'+[...Array(12)].map((_,i)=>'<path d="M50 9v'+(i%3?5:9)+'" transform="rotate('+i*30+' 50 50)"/>').join('')+'<path class="tan" d="M50 54V27" style="transform:rotate('+JI[j][2]*30+'deg)"/><path class="cho" d="M50 56V15" style="transform:rotate('+JI[j][2]*360+'deg)"/><circle class="naka" cx="50" cy="50" r="4"/></svg>'
const ichinichi='<div class="toki paper"><h3>食堂の庭</h3><div><b>朝</b><span>箱を、ほす</span></div><i></i><div><b>お昼</b><span>みんなで、食べる</span></div><i></i><div><b>夕方</b><span>なわとび。しろも来る</span></div></div>'
const KOTAE={ko:'shoku',otsu:'uoya',hei:'onkyo',tei:'toko'}
const still=k=>k==='ichinichi'?ichinichi:k==='machi'?tokei6(false,'hiru',true,[]):paper(k)

// 机
const names=a=>(a||[]).map(k=>box[k][0]).join('、')
const rows1=()=>Object.entries(negai).map(([k,n])=>'<div class="piece negai1"><strong>'+n.t+'</strong><div><button data-basho="'+k+'">'+(PLACES[st.place[k]]||'どこ？')+'</button><button data-itsu="'+k+'">'+(TIMES[st.time[k]]||'いつ？')+'</button></div><button data-why="'+k+'">'+(names(st.why[k])||'決め手は？')+'</button></div>').join('')
const rows2=()=>'<p class="michi5">土地を押して、店を置く。<br>六つの願いと、床屋さんの願いが、全部かなう町に。</p><div class="piece role"><div><strong>床屋の場所の、決め手</strong><button class="wide4" data-why="toko">'+(names(st.why.toko)||'資料を一つ')+'</button></div></div>'
const michime=j=>{const p=st.michi[j]||[];return '<span><b>'+JI[j][0]+'の道</b>　'+(p.length>1?p.map(k=>nodes[k]).join(' → '):'まだ')+'</span>'}
const rows3=()=>'<div class="tokeiban">'+hari(st.ji)+'<div class="jis" role="group" aria-label="時計">'+Object.entries(JI).map(([j,[n,t]])=>'<button data-ji="'+j+'" aria-pressed="'+(j===st.ji)+'">'+n+'<small>'+t+'</small></button>').join('')+'</div></div><div class="two5 zu6"><button data-kasane aria-pressed="'+st.kasane+'">'+(st.kasane?'図面を外す':'図面を重ねる')+'</button><button data-zu aria-pressed="'+(st.zu===st.ji)+'">'+(st.zu===st.ji?'図面は、この時刻 ✓':'図面は、この時刻？')+'</button></div><p class="michi5" aria-live="polite">'+michime('asa')+'<br>'+(st.michi.hiru?.length>1?michime('hiru')+'<br>':'')+michime('yu')+'</p>'+((st.michi[st.ji]||[]).length?'<button class="kesu" data-kesu>'+JI[st.ji][0]+'の道を消す</button>':'')
const list=()=>[rows1,rows2,rows3][mine()-1]?.()||''
const e6=()=>mine()===2?okiba(true):mine()===3?tokei6(true):''
function desk(n){
 return '<main class="desk two three four five six">'+art(15)+bar()+'<section class="bench"><div class="ask"><h2>'+['六つの願いは、どこの、いつの話？','四軒を、どこに置く？','図面に、足りない道は？'][n-1]+'</h2><p>'+['場所と、時刻と、決め手になる資料。','甲、乙、丙、丁。','図面の時刻を決めて、ほかの時刻の道を、線で引く。'][n-1]+'</p></div>'+
 '<div class="board'+(n===1?' solo solo6':' yoko5')+'">'+(n>1?'<div id="chizu">'+e6()+'</div>':'')+'<div class="rows s'+n+'" id="rows">'+list()+'</div></div>'+
 '<div class="tools4">'+button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn')+button('offer','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('hint','二人に聞く')+(st.done>=n?button('solved','解決後へ','gold'):'')+'</div></section></main>'
}
// 時刻を変える時は、絵を作り直さずに、ゆっくり入れかえる
const redo=()=>{save();const r=$('#rows');if(r)r.innerHTML=list();const c=$('#chizu');if(!c)return;const t=document.createElement('div');t.innerHTML=e6();const a=c.querySelectorAll('.sora'),b=t.querySelectorAll('.sora');if(a.length&&b.length){a.forEach((x,i)=>x.className=b[i].className);c.querySelector('svg').replaceWith(t.querySelector('svg'));c.querySelector('figure').className=t.querySelector('figure').className}else c.innerHTML=e6()}
function draw(n){
 if(n<0||n>END)return n<0?cover():null
 const g=DESK.findIndex((d,i)=>n>d&&st.done<=i);if(g>=0)n=DESK[g]
 if(sheet.open)sheet.close()
 st.page=n;down=null;pick=null;save()
 const s=scenes[n];if(s.tape){till=s.tape[1];if(!(deck.playing==='fuu'&&deck.time()>=s.tape[0]&&deck.time()<s.tape[1]))deck.play('fuu',['../six/fuu'],22,s.tape[0],.7,st.loud)}else deck.stop(0);if(st.loud&&!s.tape)deck.scene(n===0||s.end?'lake':'')
 if(s.desk===4)game.innerHTML='<main class="desk two three four five six">'+art(15)+bar()+matome(ana,st.ana,st.done>=4,button('box','調査の箱','boxbtn')+button('shoko','書庫','boxbtn'))+'</main>'
 else if(s.desk)game.innerHTML=desk(s.desk)
 else if(s.end)game.innerHTML='<main class="cover end">'+art(0)+'<div class="ending">'+stamp+'<small>第六章　足りない道　了</small><h2>止め忘れた録音機は、<br>祭りの日に、<br>何を聞いていたのか。</h2><p>第六章　了</p>'+button('seven','第七章へ','cta')+button('deskagain','机を見直す','line')+button('home','表紙へ','line')+'</div></main>'
 else{
  const item=s.still?still(s.still):''
  game.innerHTML='<main class="scene'+(item?' exhibit':'')+' two three four five six">'+art(s.art)+bar()+(item?'<div class="still">'+item+'</div>':'')+
  '<footer><div class="speech"><strong>'+(s.name||'&nbsp;')+'</strong><p>'+s.line+'</p></div><div class="controls">'+button('prev',n?'戻る':'表紙')+button('next',s.act||(n===END-1?'第六章を終える':'次へ'),s.act?'gold':'next')+'</div></footer></main>'
 }
 window.scrollTo(0,0)
}
function cover(){
 last=st.page;deck.stop(0);deck.hush();st.page=-1;if(sheet.open)sheet.close()
 game.innerHTML='<main class="cover two-cover">'+art(0)+'<header><div class="museum">'+stamp+'夕凪町郷土資料館</div>'+volume()+'</header><div class="mast"><div class="edition">水底の迷子放送</div><h1 class="h2 h5">足りない道</h1><p>この地図には、何かがない。</p></div><div class="begin"><div>第六章</div>'+button('loudstart','音ありで始める','cta')+button('start','字幕だけで始める','line')+(last>=0?button('resume','続きから','line'):'')+'<small>一〜五章の資料も使います。箱に入っています。　<a href="ch5.html">第五章へ戻る</a></small></div></main>'
}
function modal(title,html,wide=false){
 sheet.className=(wide?'wide':'')+' five six';sheet.innerHTML='<div class="modalbar"><strong>'+title+'</strong>'+button('close','閉じる')+'</div><div class="inner">'+html+'</div>'
 if(!sheet.open)sheet.showModal()
 sheet.scrollTop=0
}
const FACE={みお:16,小野寺:13,私:15}
const say=([who,s],btn=button('close','机に戻る','gold'))=>modal(who,art(FACE[who],'portrait')+'<p>'+s+'</p><div class="answers">'+btn+'</div>')
const cap=()=>2
const chosen=()=>pick?.list?(st[pick.list][pick.id]??=[]):[]
function openBox(){
 const keys=Object.keys(box).filter(k=>box[k][1]===tab&&shown(k)),c=chosen()
 modal('調査の箱'+(pick?'　決め手を選ぶ':''),(nara?'<p class="picking">『'+box[nara][0]+'』と、ならべる資料を選ぶ</p>':'')+(pick?'<p class="picking">『'+pick.title+'』　'+(c.length?names(c):cap()===1?'一つ':'二つまで')+'</p>':'')+
 '<div class="tabs4">'+[7,1,2,3,4,5,6].map(n=>'<button data-tab="'+n+'" aria-pressed="'+(n===tab)+'">'+(n===6?'書庫':n===7?'新しい':' 一二三四五'[n]+'章')+'</button>').join('')+'</div><div class="files">'+keys.map(k=>'<button data-open="'+k+'" class="'+(c.includes(k)?'in':'')+'">'+box[k][0]+'</button>').join('')+(tab===6?button('shoko',keys.length?'ほかの引き出しを開ける':'書庫の引き出しを開ける','more4'):'')+(pick||nara?'':button('nidai','もう一台で見る','more4 dai2'))+'</div>'+(pick?'<div class="answers">'+button('close','これでよい','gold')+'</div>':''),true)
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
 if(nara&&nara!==k){const x=nara;nara=null;return modal(box[x][0]+'　と　'+box[k][0],futatsu(paper(x),paper(k))+'<div class="answers">'+button('box','箱に戻る')+button('close','机に戻る','gold')+'</div>',true)}
 nara=null
 tab=box[k][1];if(k==='kirikae2'&&!st.open.includes(k)){st.open.push(k);save()}
 const c=chosen(),on=c.includes(k),full=!on&&c.length>=cap()&&cap()>1
 modal(box[k][0],'<div class="leaf4">'+paper(k)+'</div><div class="answers">'+(k==='kirikae'?button('mekuru','前のページをめくる','line5'):'')+button('box',pick?'箱に戻る':'箱を見る')+(pick?'':button('narabe','もう一枚ならべる','','data-k="'+k+'"'))+(tab===6?button('shoko','書庫を見る'):'')+(pick?button('take',on?'決め手から外す':full?'二つ選んである':'決め手にする','gold','data-k="'+k+'"'+(full?' disabled':'')):'')+'</div>',true)
}
// 道を引く。いまの時刻の線だけを直す
function step(k){
 const p=st.michi[st.ji]??=[],i=p.indexOf(k)
 if(i>=0)p.length=p.length===1?0:i+1
 else if(!p.length||near(p.at(-1),k))p.push(k)
 else return say(['私','『'+nodes[p.at(-1)]+'』から『'+nodes[k]+'』へは、一度に行けない。となりの場所から、つなごう。'])
 redo();$('[data-node="'+k+'"]')?.focus({preventScroll:true})
}
function advance(){const s=scenes[st.page];if(s&&!s.desk&&!s.end&&!s.act)draw(st.page+1)}
function begin(loud){st.loud=loud;save();if(loud)deck.unlock();if(last>0)return modal('初めから読む','<p>第六章の進み具合をリセットしますか？</p>'+button('fresh','初めから読む','gold'));st.open=opened();draw(0)}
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
 case 'volume':st.loud=!st.loud;save();$('.volume').outerHTML=volume();if(scenes[st.page]?.tape){st.loud?deck.unlock():deck.hush();return deck.play('fuu',['../six/fuu'],22,deck.time(),.7,st.loud)}if(st.loud){deck.unlock();if(st.page===0||scenes[st.page]?.end)deck.scene('lake')}else deck.hush();return
 case 'close':pick=nara=null;sheet.close();return redo()
 case 'box':return openBox()
 case 'narabe':nara=b.dataset.k;return openBox()
 case 'nidai':return modal('もう一台で見る',nidai(6,0,st.open)+'<div class="answers">'+button('box','箱に戻る','gold')+'</div>',true)
 case 'shoko':return shoko()
 case 'mekuru':return openPaper('kirikae2')
 case 'take':{const c=chosen(),k=b.dataset.k,i=c.indexOf(k);if(i>=0)c.splice(i,1);else if(c.length<2)c.push(k);save();return openBox()}
 case 'offer':{const n=mine(),r=[judge1,judge2,judge3][n-1](st);if(r)return say(r);st.done=Math.max(st.done,n);return draw(st.page+1)}
 case 'hint':case 'more':{const k=stuck(st,mine());st.hint[k]=a==='more'?Math.min((st.hint[k]||1)+1,3):st.hint[k]||1;save();return say(tips[k][st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<3?button('more','もう少し聞く'):''))}
 case 'mato':{const r=hantei(ana,st.ana);if(r)return say(r);st.done=4;return draw(st.page+1)}
 case 'mhint':case 'mmore':{const k=nayami(ana,st.ana),t=ana.tips[k];st.hint[k]=a==='mmore'?Math.min((st.hint[k]||1)+1,t.length):st.hint[k]||1;save();return say(t[st.hint[k]-1],button('close','机に戻る','gold')+(st.hint[k]<t.length?button('mmore','もう少し聞く'):''))}
 case 'seven':location.href='ch7.html';return
 case 'deskagain':return draw(DESK[0])
 }
}
function handle(e){
 if(Date.now()<debounce)return
 if(st.loud&&st.page>=0)deck.unlock()
 const g=e.target.closest('[data-node]');if(g)return step(g.dataset.node)
 const o=e.target.closest('[data-tochi]')
 if(o){const x=o.dataset.tochi;pick={id:x};return modal(PLOTS[x]+'の土地に、置く店','<div class="files">'+Object.entries(SHOPS).map(([k,n])=>{const y=Object.keys(st.oki).find(q=>st.oki[q]===k);return '<button data-ten="'+k+'" class="'+(y===x?'in':'')+'">'+n+(y?'<small>　いま '+PLOTS[y]+'</small>':'')+'</button>'}).join('')+'</div>'+(st.oki[x]?'<div class="answers"><button data-dokeru>店をどける</button></div>':''))}
 const b=e.target.closest('button')
 if(b){
  const d=b.dataset
  if(d.why){pick={list:'why',id:d.why,title:d.why==='toko'?'床屋の場所':negai[d.why].t};return openBox()}
  if(d.basho||d.itsu){const D=d.basho?PLACES:TIMES,a=d.basho?'place':'time',id=d.basho||d.itsu;pick={id,at:a};return modal('『'+negai[id].t+'』は、'+(d.basho?'どこ？':'いつ？'),'<div class="files">'+Object.entries(D).map(([k,n])=>'<button data-set5="'+k+'" class="'+(st[a][id]===k?'in':'')+'">'+n+'</button>').join('')+'</div>')}
  if(d.set5){st[pick.at][pick.id]=d.set5;pick=null;sheet.close();return redo()}
  if(d.ten){const x=pick.id,o=Object.keys(st.oki).find(y=>st.oki[y]===d.ten),m=st.oki[x];if(o&&o!==x){if(m)st.oki[o]=m;else delete st.oki[o]}st.oki[x]=d.ten;pick=null;sheet.close();return redo()}
  if('dokeru' in d){delete st.oki[pick.id];pick=null;sheet.close();return redo()}
  if(d.ji){st.ji=d.ji;redo();return $('[data-ji="'+d.ji+'"]')?.focus({preventScroll:true})}
  if('kasane' in d){st.kasane=!st.kasane;redo();return $('[data-kasane]')?.focus({preventScroll:true})}
  if('zu' in d){st.zu=st.zu===st.ji?'':st.ji;redo();return $('[data-zu]')?.focus({preventScroll:true})}
  if('kesu' in d){st.michi[st.ji]=[];return redo()}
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
sheet.addEventListener('close',()=>{if(!sheet.open){pick=nara=null;redo()}})
game.onkeydown=e=>{if(e.target.closest?.('[data-node],[data-tochi]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();handle(e)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){deck.hush();if(deck.playing)deck.stop()}})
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
setInterval(()=>{if(deck.playing==='fuu'&&deck.time()>=till)deck.stop()},120)
cover()
