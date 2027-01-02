// 資料室。資料だけを見るページ。ゲームと別の機械で開いても、同じ機械の別の窓で開いてもよい。
import {box as box4,drawers as hiki4,none} from '../four/plot.js?5'
import {drawers as hiki5,box5} from '../five/plot.js?5'
import {box6} from '../six/plot.js?1'
import {box7} from '../seven/plot.js?1'
import {box8} from '../eight/plot.js?1'
import {box,paper} from '../eight/papers8.js?1'
import {paper as paper4} from '../four/papers4.js?2'
import {modosu} from './okuri.js?2'
const $=s=>document.querySelector(s),root=$('#shitsu'),key='yunagi-shiryo-1',KAN=['','一','二','三','四','五','六','七','終'],MAX=8
let st={c:0,s:0,open:[],shiori:[],mita:[]},tab='',on=[],tasu=false
const yomu=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(st))}catch{}}
const fue=(a,b)=>[...new Set([...a,...b])]
st={...st,...yomu(key)||{}}
// 同じ機械のゲームの進み具合。どの章まで来たかは、始めたことのある、いちばん先の章。
function ie(){
 const f=yomu('yunagi-five-1'),g=yomu('yunagi-four-2'),h=yomu('yunagi-three-1'),x=yomu('yunagi-six-1'),z=yomu('yunagi-seven-1'),w=yomu('yunagi-eight-1'),c=w?.page>0?8:z?.page>0?7:x?.page>0?6:f?.page>0?5:g?.page>0?4:h?.page>0?3:0
 if(!c)return false
 if(c>=st.c){if(c>st.c)st.s=0;st.c=c;if(c===4&&(g.done>1)||c===7&&z.done>0||c===8)st.s=1;st.open=fue(st.open,[...(g?.open||[]),...(c>4?f?.open||[]:[]),...(c>5?[...x?.open||[],'kirikae2']:[]),...(c>6?z?.open||[]:[]),...(c>7?[...w.open||[],'tegami7']:[])])}
 save();return true
}
// QRコードの中身。先の章の物なら入れかえ、同じ章なら足す。
function todoku(){
 const q=new URLSearchParams(location.hash.slice(1)),c=+q.get('c');if(!(c>=3&&c<=MAX))return false
 const names=modosu(q.get('o')||'0')
 if(c>=st.c){if(c>st.c)st.s=0;st.c=c;if(q.get('s')==='1')st.s=1;st.open=fue(st.open,names)}
 save();return true
}
const atarashii=k=>k in box5||k==='fudan',saki=k=>k in box8?st.c<8:k in box7?st.c<7:k in box6?st.c<6:atarashii(k)&&st.c<5,hikis=()=>st.c<4?[]:st.c===4?hiki4:hiki5
// いま見てよい資料か。先の章の物は出さない。
function aru(k){
 if(saki(k))return false
 const shelf=box[k]?.[1]??box4[k][1],d=box[k]?.[2]
 if(st.c===3)return shelf<=3&&k!=='tape3'
 if(k==='fuda')return st.c===4
 if(st.c===4&&box4[k]?.[2]===3&&!st.s)return false
 return !d||st.open.includes(d)
}
const ALL=()=>[...Object.keys(box),'fuda'].filter(k=>k!=='fuda'||st.c===4).filter(aru)
const name=k=>box[k]?.[0]??box4[k][0],tana=k=>k==='fuda'?4:box[k][1]
const html=k=>k==='fuda'?paper4(k):paper(k)
const button=(d,t,cl='',more='')=>'<button class="'+cl+'" '+d+' '+more+'>'+t+'</button>'
const tabs=()=>[['','ぜんぶ'],...[1,2,3,4,5,7,8,9].filter(n=>n<6?n<=st.c:st.c>=n-1).map(n=>[n,n>8?'終章':KAN[n>6?n-1:n]+'章']),...(st.c>3?[[6,'書庫']]:[]),['s','しおり']]
const list=()=>ALL().filter(k=>tab===''||(tab==='s'?st.shiori.includes(k):tana(k)===tab))
const fuda=k=>'<div class="fuda'+(on.includes(k)?' on':'')+'"><button class="mise" data-miru="'+k+'" aria-label="'+name(k)+'を見る"><span class="mini four five six seven eight" inert aria-hidden="true">'+html(k)+'</span><b>'+name(k)+'</b></button>'+button('data-shiori="'+k+'"','<svg viewBox="0 0 20 28" aria-hidden="true"><path d="M2 1h16v25l-8-7-8 7z"/></svg>','shiori'+(st.shiori.includes(k)?' tsuita':''),'aria-pressed="'+st.shiori.includes(k)+'" aria-label="'+name(k)+'のしおり"')+'</div>'
const mado=k=>'<section class="mado"><div class="kubi"><strong>'+name(k)+'</strong>'+button('data-shiori="'+k+'"',st.shiori.includes(k)?'しおりを取る':'しおり')+(k==='kirikae'&&st.c>4?button('data-mae','前のページ'):'')+button('data-nuku="'+k+'"','しまう')+'</div><div class="inner two three four five six seven eight"><div class="leaf4">'+html(k)+'</div></div></section>'
function hikidashi(){
 return '<div class="inner hako5"><div class="hikis">'+hikis().map(n=>{const a=st.open.includes(n),c=Object.keys(box).filter(k=>(box[k][2]===n||box[k][2]===n+'7'&&st.open.includes(n+'7'))&&!saki(k));return '<button data-hiki="'+n+'" class="'+(a?'on':'')+'"><b>'+n+'</b>'+(a?'<small>'+(c.length>1?c.length+'枚':c.length?name(c[0]):'空')+'</small>':'')+'</button>'}).join('')+'</div></div>'
}
function draw(keep=true){
 const y=keep?scrollY:0
 if(!st.c){root.innerHTML='<div class="irori"><h1>資料室</h1><p>集めた資料だけを見る所です。</p><p>ゲームの「調査の箱」で「もう一台で見る」を押し、出てきた印をこの機械のカメラで読んでください。</p><p>または、いま遊んでいる章を選びます。</p><div class="erabu">'+[3,4,5,6,7,8].map(n=>button('data-sho="'+n+'"',n>7?'終章':'第'+KAN[n]+'章')).join('')+'</div><a href="./">ゲームへ</a></div>';return}
 const L=list(),n=on.length
 document.body.classList.toggle('miteiru',n>0&&!tasu)
 root.innerHTML='<div class="tana"><div class="atama"><h1>資料室</h1><span>'+(st.c>7?'終章':'第'+KAN[st.c]+'章')+'　'+ALL().length+'枚</span></div>'+
 '<nav class="tabs5">'+tabs().map(([k,t])=>button('data-tab="'+k+'"',t,'','aria-pressed="'+(k===tab)+'"')).join('')+'</nav>'+
 (tasu?'<p class="matsu"><span>『'+name(on[0])+'』と、ならべる資料を選ぶ</span>'+button('data-yame','やめる')+'</p>':'')+
 (tab===6?'<p class="setsumei">ゲームで開けた引き出しは、ここでも開けられます。</p>'+hikidashi():'')+
 '<div class="fudas">'+(L.length?L.map(fuda).join(''):tab===6?'':'<p class="setsumei">'+(tab==='s'?'気になる資料に、しおりをはさんでおけます。':'まだ、ありません。')+'</p>')+'</div>'+
 '<div class="shita0">'+button('data-modosu','章を選び直す')+'</div></div>'+
 '<div class="tsukue n'+n+'">'+(n?on.map(mado).join('')+'<div class="shita">'+(n<2?button('data-tasu','もう一枚ならべる','kin'):button('data-ireru','入れかえる','kin'))+button('data-owari','棚に戻る')+'</div>':'<p class="kara">資料を選ぶと、ここに出ます。<br>二枚まで、ならべられます。</p>')+'</div>'
 scrollTo(0,y)
}
const hiroi=()=>matchMedia('(min-width:900px)').matches
function miru(k){
 if(!st.mita.includes(k))st.mita.push(k)
 if(on.includes(k)){if(tasu)return;return draw()}
 if(tasu||(hiroi()&&on.length))on=[on[0],k];else on=[k]
 tasu=false;save();draw();$('.tsukue .mado:last-of-type .inner')?.scrollTo(0,0)
}
root.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.miru)return miru(d.miru)
 if(d.shiori){const k=d.shiori;st.shiori=st.shiori.includes(k)?st.shiori.filter(x=>x!==k):[...st.shiori,k];save();return draw()}
 if('tab' in d){tab=d.tab===''||d.tab==='s'?d.tab:+d.tab;return draw(false)}
 if(d.hiki){const n=d.hiki;for(const x of [n,...((st.c===8||st.c===7&&st.s)&&n!=='早瀬'?[n+'7']:[])])if(!st.open.includes(x))st.open.push(x);save();draw();return n==='早瀬'?kotoba(none[1]):null}
 if(d.nuku){on=on.filter(x=>x!==d.nuku);return draw()}
 if('mae' in d){if(!st.open.includes('kirikae2'))st.open.push('kirikae2');on=on.map(k=>k==='kirikae'?'kirikae2':k).filter((k,i,a)=>a.indexOf(k)===i);save();return draw()}
 if('tasu' in d){tasu=true;return draw()}
 if('yame' in d){tasu=false;return draw()}
 if('ireru' in d){on.reverse();return draw()}
 if('owari' in d){on=[];tasu=false;return draw()}
 if(d.sho){st.c=+d.sho;st.s=st.c===4||st.c>6?1:0;if(st.c===8&&!st.open.includes('tegami7'))st.open.push('tegami7');save();return draw(false)}
 if('modosu' in d){st={c:0,s:0,open:[],shiori:st.shiori,mita:[]};on=[];tab='';history.replaceState(null,'',location.pathname);save();return draw(false)}
}
function kotoba(t){const p=document.createElement('p');p.className='kotoba';p.setAttribute('role','status');p.textContent='みお'+t;document.body.append(p);setTimeout(()=>p.remove(),4200)}
todoku()||ie()
draw(false)
addEventListener('hashchange',()=>{if(todoku())draw()})
// 同じ機械の別の窓でゲームが進んだら、すぐ増える
addEventListener('storage',e=>{if(/^yunagi-(three|four|five|six|seven|eight)/.test(e.key||'')){const n=ALL().length;ie();if(ALL().length!==n||!root.firstChild)draw()}})
matchMedia('(min-width:900px)').onchange=()=>draw()
