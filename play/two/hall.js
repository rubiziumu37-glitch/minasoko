// 集会所の見取り図と、そこに立った時の見え方を描く。x は東へ、y は北へ、単位メートル。紙は南が上。
export const DIRS=['北','東','南','西']
const INK='#33302b',X=x=>490-x*21,Y=y=>70+y*20
const line=(x1,y1,x2,y2,w=2,c=INK)=>'<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'
function windows(x,n){
 const w=30,g=n===5?12:22,st=70+(280-n*w-(n-1)*g)/2
 let s=line(x,70,x,350,7)
 for(let i=0;i<n;i++){const y=st+i*(w+g);s+='<rect x="'+(x-6)+'" y="'+y+'" width="12" height="'+w+'" fill="#efe6cd" stroke="'+INK+'" stroke-width="2"/>'}
 return s
}
function panels(vertical,at,a,b,n,off){
 let s='';const k=(b-a)/n
 for(let i=0;i<n;i++){const d=at+(i%2?3:-3),p=a+i*k+2,q=a+(i+1)*k-2;s+=vertical?line(d,p,d,q,3):line(p,d,q,d,3)}
 return off?'<g opacity=".16">'+s+'</g>':s
}
export function sketch(gone,dir,live=true){
 const mark=(k,x,y,what)=>live?'<g class="mark'+(gone.has(k)?' off':'')+'" data-k="'+k+'" role="button" tabindex="0" aria-pressed="'+gone.has(k)+'" aria-label="'+k+'、'+what+'を'+(gone.has(k)?'戻す':'外す')+'"><circle cx="'+x+'" cy="'+y+'" r="34" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="19" fill="'+(gone.has(k)?'#efe6cd':'#a33b2a')+'" stroke="#a33b2a" stroke-width="2.5"/><text x="'+x+'" y="'+(y+1)+'" fill="'+(gone.has(k)?'#a33b2a':'#fff')+'">'+k+'</text></g>':''
 const px=X(3.3),py=Y(5.4),a={'北':90,'東':180,'南':-90,'西':0}[dir]
 const open=gone.has('い')&&gone.has('ろ')
 return '<svg class="plan" viewBox="0 0 560 400" role="group" aria-label="集会所の見取り図。南が上">'+
 '<rect x="'+X(20)+'" y="70" width="420" height="280" fill="#f7f0dc"/>'+
 line(X(20),70,X(0),70,7)+windows(X(0),5)+windows(X(20),3)+panels(false,350,X(20),X(0),8,gone.has('は'))+
 panels(true,X(6.7),70,350,6,gone.has('い'))+panels(true,X(13.3),70,350,6,gone.has('ろ'))+
 '<g font-size="18" fill="'+INK+'" text-anchor="middle" opacity="'+(open?.22:1)+'"><text x="'+X(3.3)+'" y="112">表の間</text><text x="'+X(10)+'" y="112">中の間</text><text x="'+X(16.7)+'" y="112">奥の間</text></g>'+
 '<g font-size="17" fill="#8a4a3c" text-anchor="middle"><text x="280" y="48">南</text><text x="280" y="388">北</text><text x="'+(X(20)-26)+'" y="215">東</text><text x="'+(X(0)+26)+'" y="215">西</text></g>'+
 (live||dir?'<g class="who"'+(live?' data-turn="1" role="button" tabindex="0" aria-label="撮った人。今は'+dir+'を向いている。押すと回る"':'')+'><circle cx="'+px+'" cy="'+py+'" r="44" fill="transparent"/><path transform="translate('+px+' '+py+') rotate('+a+')" d="M0 0L62 -34A72 72 0 0 1 62 34Z" fill="#1d5f74" opacity=".25"/><circle cx="'+px+'" cy="'+py+'" r="15" fill="#1d5f74"/><path transform="translate('+px+' '+py+') rotate('+a+')" d="M20 -7L33 0L20 7Z" fill="#1d5f74"/></g>':'')+
 '<g font-size="20" text-anchor="middle" dominant-baseline="central">'+mark('い',X(6.7),Y(10.5),'ふすま')+mark('ろ',X(13.3),Y(10.5),'障子')+mark('は',X(11),350,'ガラス戸')+'</g></svg>'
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
