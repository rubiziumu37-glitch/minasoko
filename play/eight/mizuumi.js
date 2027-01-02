// 終章の最後。一章と同じ湖の、夜。水の底の町に、帰り道の順に明かりがともる。
// 三枚の絵を重ねて、その場で計算する（design/tsukiyo.py が書き出す）。kurai＝月夜、hikari＝明かりだけ、men＝赤:水 緑:ともる順 青:星空
// 計算できない機械や、動きを減らす設定では、二枚の絵を重ねて見せる。
const V='attribute vec2 p;varying vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}'
const F=`precision highp float;varying vec2 q;uniform sampler2D A,B,C;uniform vec2 bai,zure;uniform float t,ten,hy,tate;uniform vec2 tsuki;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y)*2.-1.;}
float f2(vec2 p){return n(p)*.6+n(p*2.1+7.3)*.3+n(p*4.3-3.1)*.15;}
vec3 hodoku(vec3 c){return -log(max(1.-pow(c,vec3(2.05)),.002))/2.1;}
void main(){
 vec2 u=vec2(q.x,1.-q.y);u=zure+u*bai;
 vec3 m=texture2D(C,u).rgb;float y=max(u.y-hy,.004),oku=clamp(y/.42,.03,1.);
 // 水面の波。遠いほど細かい
 vec2 w=vec2((u.x-.5)*tate/y*.9,.30/y);
 float a=f2(w*vec2(5.,9.)+vec2(t*.16,t*.42)),b=f2(w*vec2(3.,16.)+vec2(-t*.22,t*.30)+9.);
 vec2 d=vec2(a*.0032+b*.0016,b*.0021)*pow(oku,.55)*smoothstep(.15,.9,m.r);
 float ki=sin(u.x*9.+t*.55)+sin(u.y*13.+t*.41),ha=(1.-m.r)*(1.-m.b)*smoothstep(.42,.05,u.y);
 vec2 e=vec2(ki,ki*.4)*.00042*ha*smoothstep(.0,.25,abs(u.x-.5)+.1);
 vec3 c=hodoku(texture2D(A,u+d*.55+e).rgb);
 // 月の道のきらめき
 float mi=smoothstep(.05,.5,dot(c,vec3(.33)))*m.r;c*=1.+mi*(a*.55+b*.55);
 // 星のまたたき。月のまわりは動かさない
 float ho=m.b*smoothstep(.10,.30,dot(c,vec3(.33)))*smoothstep(.16,.30,distance(u*vec2(tate,1.),tsuki*vec2(tate,1.)));c*=1.-ho*(.35+.35*sin(t*1.7+h(floor(u*vec2(260.,150.)))*40.));
 // 霧が、ゆっくり流れる
 float kiri=(1.-m.r)*(1.-m.b)*smoothstep(.16,.28,u.y)*smoothstep(hy+.04,hy-.12,u.y);c*=1.+kiri*.20*f2(vec2(u.x*5.-t*.020,u.y*16.));
 // 水の底の明かり
 vec3 g=pow(texture2D(B,u+d).rgb,vec3(2.2))*1.6;vec2 k=vec2(.022/tate,.022);float T=(texture2D(C,u+d).g*2.+texture2D(C,u+k).g+texture2D(C,u-k).g+texture2D(C,u+vec2(k.x,-k.y)).g+texture2D(C,u+vec2(-k.x,k.y)).g)/6.,on=smoothstep(T-.07,T+.20,ten);
 float yura=1.+m.r*(.16*a+.10*b)+.03*sin(t*2.1+T*60.);
 c+=g*on*yura*(1.+.35*exp(-pow((ten-T-.05)/.05,2.)));
 gl_FragColor=vec4(pow(1.-exp(-max(c,0.)*2.1),vec3(1./2.05))+(h(q*917.+t)-.5)*.012,1.);}`
const shizuka=matchMedia('(prefers-reduced-motion:reduce)')
// oya の中に、湖を置く。hajime＝はじめの明かり（0〜1）、nagasa＝全部ともるまでの秒
export function mizuumi(oya,{hajime=0,nagasa=15,machi=1.6}={}){
 const tate=matchMedia('(orientation:portrait)').matches,k=tate?'v':'h',P='play/eight/mizu-',W=tate?918:1632,H=tate?1632:918
 oya.innerHTML='<img src="'+P+'kurai-'+k+'.webp?1" alt="月夜の湖。一章のはじめと同じ景色。水の底に、明かりのついた町が見える"><img class="tomoru8" src="art/'+k+'27.webp?2" alt="" style="--n:'+(hajime?0:nagasa)+'s;--m:'+(hajime?0:machi)+'s"><canvas></canvas>'
 const cv=oya.querySelector('canvas'),gl=!shizuka.matches&&cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'})
 if(!gl)return {ten:()=>1,owaru(){}}
 const S=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram()
 gl.attachShader(pr,S(gl.VERTEX_SHADER,V));gl.attachShader(pr,S(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr)
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return {ten:()=>1,owaru(){}}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0)
 const U=n=>gl.getUniformLocation(pr,n);let ikiru=true,t=0,mae=0,ten=hajime
 const e=['kurai','hikari','men'].map((n,i)=>new Promise((ok,ng)=>{const im=new Image;im.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.uniform1i(U('ABC'[i]),i);ok()};im.onerror=ng;im.src=P+n+'-'+k+'.webp?1'}))
 const egaku=now=>{
  if(!ikiru||!oya.isConnected){ikiru=false;gl.getExtension('WEBGL_lose_context')?.loseContext();return}
  requestAnimationFrame(egaku)
  const s=Math.min(.1,(now-(mae||now))/1000);if(mae&&now-mae<30)return;mae=now;if(document.hidden)return
  t+=s;ten=hajime||Math.min(1.22,Math.max(0,t-machi)/nagasa*1.22)
  const r=oya.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,1.6,1700/Math.max(r.width,r.height)),w=Math.round(r.width*q),h=Math.round(r.height*q);if(!w||!h)return
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
  const a=r.width/r.height,b=W/H,yoru=1.07-.06*Math.min(1,(hajime?1:t/26))**.6;let x=1,y=1;if(a>b)y=b/a;else x=a/b;x/=yoru;y/=yoru
  const ox=tate?.52:.5,oy=tate?.52:.56;gl.uniform2f(U('bai'),x,y);gl.uniform2f(U('zure'),(1-x)*ox,(1-y)*oy);gl.uniform1f(U('t'),t+20);gl.uniform1f(U('ten'),ten);gl.uniform1f(U('hy'),tate?.5:.489);gl.uniform1f(U('tate'),b);gl.uniform2f(U('tsuki'),tate?.18:.1465,tate?.187:.15);gl.drawArrays(gl.TRIANGLES,0,3)
 }
 Promise.all(e).then(()=>{if(!ikiru)return;oya.classList.add('ugoku8');requestAnimationFrame(egaku)}).catch(()=>{ikiru=false})
 return {ten:()=>ten,owaru(){ikiru=false}}
}
