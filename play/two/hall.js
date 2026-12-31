// 集会所の見取り図と、そこに立った時の見え方を描く。x は東へ、y は北へ、単位メートル。紙は南が上。
export const DIRS=['北','東','南','西']
const INK='#33302b',S=17,T=5,WD=20,HT=14,X=x=>420-x*S,Y=y=>95+y*S,F='#e3d6b4',G='#fffdf2'
// 壁に沿った位置 t と、床から外へ開いた高さ d を、紙の上の点に直す
const on=(side,t,d)=>side==='北'?[X(t),Y(HT+d)]:side==='南'?[X(t),Y(-d)]:side==='東'?[X(WD+d),Y(t)]:[X(-d),Y(t)]
const box=(side,a,b,lo,hi,f,w=1.6)=>'<path d="M'+[on(side,a,lo),on(side,b,lo),on(side,b,hi),on(side,a,hi)].map(q=>q.join(' ')).join('L')+'Z" fill="'+f+'" stroke="'+INK+'" stroke-width="'+w+'"/>'
const rule=(p,q,w=1)=>'<path d="M'+p.join(' ')+'L'+q.join(' ')+'" stroke="'+INK+'" stroke-width="'+w+'"/>'
function pane(side,a,b,lo,hi){return box(side,a,b,lo,hi,G,2)+rule(on(side,(a+b)/2,lo),on(side,(a+b)/2,hi),.7)+rule(on(side,a,(lo+hi)/2),on(side,b,(lo+hi)/2),.7)}
function flap(side,kind,off){
 const L=side==='北'||side==='南'?WD:HT;let s=box(side,0,L,0,T,F,2)
 if(kind==='五'||kind==='三'){
 const n=kind==='五'?5:3,w=1.75,g=n===5?.6:1.1,st=(L-n*w-(n-1)*g)/2
 for(let i=0;i<n;i++)s+=pane(side,st+i*(w+g),st+i*(w+g)+w,2.9,4.5)
 }else{
 for(let i=0;i<8;i++)s+=pane(side,1.35+i*2.2,3.15+i*2.2,3.6,4.6)
 if(kind==='板')for(let i=1;i<28;i++)s+=rule(on(side,i*L/28,0),on(side,i*L/28,3.1),.7)
 else if(off)s+=box(side,1,L-1,0,2.6,'#a9c4a4',1.4)
 else for(let i=0;i<8;i++)s+=pane(side,1+i*2.25,3.25+i*2.25,.08,2.6)
 }
 return s
}
function screen(x,off){let s='';for(let i=0;i<6;i++){const d=X(x)+(i%2?2.6:-2.6);s+=rule([d,Y(i*HT/6)+2],[d,Y((i+1)*HT/6)-2],3)}return off?'<g opacity=".13">'+s+'</g>':s}
export function sketch(gone,dir,live=true){
 const mark=(k,x,y,what)=>live?'<g class="mark'+(gone.has(k)?' off':'')+'" data-k="'+k+'" role="button" tabindex="0" aria-pressed="'+gone.has(k)+'" aria-label="'+k+'、'+what+'を'+(gone.has(k)?'戻す':'外す')+'"><circle cx="'+x+'" cy="'+y+'" r="31" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="17" fill="'+(gone.has(k)?'#efe6cd':'#a33b2a')+'" stroke="#a33b2a" stroke-width="2.5"/><text x="'+x+'" y="'+(y+1)+'" fill="'+(gone.has(k)?'#a33b2a':'#fff')+'">'+k+'</text></g>':''
 const px=X(3.1),py=Y(6.2),a={'北':90,'東':180,'南':-90,'西':0}[dir],open=gone.has('い')&&gone.has('ろ')
 return '<svg class="plan" viewBox="-34 -10 568 450" role="group" aria-label="集会所の見取り図。床のまわりに四つの壁を開いて描いてある。南が上">'+
 '<rect x="'+X(WD)+'" y="'+Y(0)+'" width="'+WD*S+'" height="'+HT*S+'" fill="#f7f0dc" stroke="'+INK+'" stroke-width="3"/>'+
 flap('南','板')+flap('北','戸',gone.has('は'))+flap('東','三')+flap('西','五')+screen(6.7,gone.has('い'))+screen(13.3,gone.has('ろ'))+
 '<g font-size="16" fill="'+INK+'" text-anchor="middle" opacity="'+(open?.2:1)+'"><text x="'+X(3.3)+'" y="'+Y(1.9)+'">表の間</text><text x="'+X(10)+'" y="'+Y(1.9)+'">中の間</text><text x="'+X(16.7)+'" y="'+Y(1.9)+'">奥の間</text></g>'+
 '<g font-size="15" fill="#8a4a3c" text-anchor="middle"><text x="250" y="5">南</text><text x="250" y="434">北</text><text x="-20" y="222">東</text><text x="520" y="222">西</text></g>'+
 '<g class="who"'+(live?' data-turn="1" role="button" tabindex="0" aria-label="撮った人。今は'+dir+'を向いている。押すと回る"':'')+'><circle cx="'+px+'" cy="'+py+'" r="40" fill="transparent"/><path transform="translate('+px+' '+py+') rotate('+a+')" d="M0 0L52 -29A62 62 0 0 1 52 29Z" fill="#1d5f74" opacity=".25"/><circle cx="'+px+'" cy="'+py+'" r="14" fill="#1d5f74"/><path transform="translate('+px+' '+py+') rotate('+a+')" d="M18 -7L31 0L18 7Z" fill="#1d5f74"/></g>'+
 '<g font-size="18" text-anchor="middle" dominant-baseline="central">'+mark('い',X(6.7),Y(11.2),'ふすま')+mark('ろ',X(13.3),Y(11.2),'障子')+mark('は',X(10),Y(HT+1.35),'ガラス戸')+'</g></svg>'
}
// 立った所から見える四つの面。仕切りが残っていれば、そこで止まる。
export function face(gone,dir){
 if(dir==='西')return '五'
 if(dir==='南')return '板'
 if(dir==='北')return gone.has('は')?'外':'戸'
 return !gone.has('い')?'襖':!gone.has('ろ')?'障':'三'
}
const words={五:'高い窓が五つ',三:'高い窓が三つ',板:'板の壁',戸:'ガラス戸',外:'外',襖:'ふすま',障:'障子'}
export function around(gone,dir){
 const i=DIRS.indexOf(dir);return {left:face(gone,DIRS[(i+3)%4]),front:face(gone,dir),right:face(gone,DIRS[(i+1)%4])}
}
function wall(kind,p){ // p(u,v): 面の中の位置（左上が0,0、右下が1,1）を画面に写す
 const poly=(a,b,c,d,f,s='#4b3a28')=>'<path d="M'+[p(a,b),p(c,b),p(c,d),p(a,d)].map(q=>q.map(z=>z.toFixed(1)).join(' ')).join('L')+'Z" fill="'+f+'" stroke="'+s+'" stroke-width="1.2"/>'
 let s=poly(0,0,1,1,{板:'#b08a5c',襖:'#efe4c8',障:'#f6f1e2',外:'#a9c4a4'}[kind]||'#c3a077')
 const n={五:5,三:3}[kind]
 if(n)for(let i=0;i<n;i++){const w=n===5?.12:.13,g=n===5?.05:.09,x=(1-n*w-(n-1)*g)/2+i*(w+g);s+=poly(x,.1,x+w,.36,'#fff3c4')}
 if(kind==='板')for(let i=1;i<12;i++)s+=poly(i/12,.3,i/12,1,'none','#8d6b42')
 if(kind==='戸')for(let i=0;i<8;i++){s+=poly(i/8,.32,(i+1)/8,1,'#d5e6e6');s+=poly(i/8,.66,(i+1)/8,.66,'none')}
 if(kind==='襖')for(let i=0;i<4;i++){s+=poly(i/4,.12,(i+1)/4,1,'#efe4c8');const c=p(i/4+(i%2?.03:.22),.62);s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="2.4" fill="#4b3a28"/>'}
 if(kind==='障')for(let i=0;i<6;i++)for(let j=0;j<4;j++)s+=poly(i/6,.12+j*.22,(i+1)/6,.34+j*.22,'#f9f5ea','#8d6b42')
 return s
}
export function view(gone,dir){
 const v=around(gone,dir),near=['襖','障'].includes(v.front),k=v.front==='襖'?.72:v.front==='障'?.58:.44
 const w=300,h=200,fw=w*k,fh=h*k*.92,x=(w-fw)/2,y=(h-fh)*.42
 const mix=(a,b,t)=>a+(b-a)*t
 return '<svg class="view" viewBox="0 0 300 200" role="img" aria-label="'+dir+'を向くと、正面に'+words[v.front]+'、左に'+words[v.left]+'、右に'+words[v.right]+'"><rect width="300" height="200" fill="#6b4a2f"/><path d="M0 0H300L'+(x+fw)+' '+y+'H'+x+'Z" fill="#3b2a1c"/>'+
 wall(v.left,(a,b)=>[mix(0,x,a),mix(mix(0,y,a),mix(h*.92,y+fh,a),b)])+
 wall(v.right,(a,b)=>[mix(w,x+fw,1-a),mix(mix(0,y,1-a),mix(h*.92,y+fh,1-a),b)])+
 wall(v.front,(a,b)=>[x+fw*a,y+fh*b])+(near?'':'<path d="M0 176Q150 138 300 176" fill="none" stroke="#fff8e4" stroke-width="2.5"/>')+'</svg>'
}
