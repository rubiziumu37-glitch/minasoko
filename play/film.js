// 写真ごとの時計の位置、時刻、帯、水風船
export const views = [
 [1033,190,0,'藤','輪'],[1033,190,1,'波','輪'],[1033,190,0,'波','星'],
 [1033,190,0,'波','輪'],[1033,190,1,'藤','星'],[1033,190,0,'藤','星']
]
const no=i=>'0'+(i+1)
export function picture(i,full=false){
 if(i<0)return '<span class="fPrint whole"><img draggable="false" src="play/film/father.webp" alt="母の帯に白い波。少年の左手の水風船に白い輪。右に放送卓。"></span>'
 const [x,y,early,obi,toy]=views[i]
 const alt='壁の時計は'+(early?'四時四十五分':'五時')+'。母親の帯は'+obi+'、男の子の'+(i===1?'右':'左')+'手の水風船は'+toy+'の模様。'+(full?'床に大きな白い弧。':'')
 // 文字盤の目盛りに重ねる長針と短針
 return '<span class="fPrint'+(full?' whole':'')+'"><img draggable="false" src="play/film/'+no(i)+'.webp" alt="'+alt+'">'+
 '<svg viewBox="0 0 1536 1024" aria-hidden="true"><g fill="#291910" transform="translate('+x+' '+y+') scale(.86)">'+
 '<path transform="rotate('+(early?-90:0)+')" d="M-3 7V-25L0 -47L3 -25V7Z"/>'+
 '<path transform="rotate('+(early?142.5:150)+')" d="M-4 6V-18L0 -34L4 -18V6Z"/><circle r="5"/><circle r="1.8" fill="#b88f51"/></g></svg></span>'
}
export const album=(picked=-1)=>'<div class="fGrid">'+views.map((_,i)=>'<button data-film="'+i+'" aria-label="後ろからの写真 '+no(i)+'" aria-pressed="'+(i===picked)+'">'+picture(i)+'<b>'+no(i)+(picked===i?'　選択中':'')+'</b></button>').join('')+'</div>'
export const unmask=()=>'<button class="fFull" data-film="full">'+picture(3,true)+'<span>台紙から外した写真　／　拡大</span></button>'

export function viewer(code,pick,compare=false){
 const full=code==='full',box=document.createElement('dialog')
 let i=full?3:Number(code),both=compare
 const btn=(id,title)=>'<button type="button" data-id="'+id+'">'+title+'</button>'
 box.className='fLens'
 box.setAttribute('aria-label','住民写真展')
 box.innerHTML='<div class="fShell"><div class="fBar"><strong aria-live="polite"></strong>'+btn('close','閉じる')+'</div><div class="fStage"></div><div class="fMenu">'+
 (full?'':'<div class="fPages">'+btn('prev','前へ')+views.map((_,j)=>btn(j,no(j))).join('')+btn('next','次へ')+'</div>')+
 '<div class="fTools">'+btn('zoom','拡大')+(full?'':btn('both','正面の写真と並べる')+(pick?btn('pick','みおに見せる'):''))+'</div><div class="fTip"></div></div></div>'
 const q=s=>box.querySelector(s),stage=q('.fStage'),key=n=>q('[data-id="'+n+'"]')
 function advance(n){i=(i+n+6)%6;draw()}
 function tip(){
  const big=q('.fPane:last-child').classList.contains('big')
  key('zoom').textContent=big?'縮小':'拡大'
  q('.fTip').textContent=big?'指で動かして見る。タップで元の大きさに戻る。':(full?'':'左右になぞって写真を送る。')+'タップで拡大'
 }
 function zoom(el,x=.5,y=.5){
  const on=el.classList.toggle('big')
  el.scrollLeft=on?el.scrollWidth*x-el.clientWidth/2:0
  el.scrollTop=on?el.scrollHeight*y-el.clientHeight/2:0
  tip()
 }
 function pane(n){
  const label=n<0?'正面の写真':'後ろからの写真 '+no(n)
  return '<div class="fPane" tabindex="0" role="button" aria-label="'+label+'を拡大・縮小"><div class="fMat">'+picture(n,full)+'</div></div>'
 }
 function draw(){
  q('strong').textContent=full?'後ろからの写真　04　全体':'後ろからの写真　'+no(i)+' ／ 06'
  if(!full){
   views.forEach((_,j)=>key(j).setAttribute('aria-pressed',String(i===j)))
   key('both').textContent=both?'後ろからの写真だけ':'正面の写真と並べる'
  }
  stage.classList.toggle('two',both)
  stage.innerHTML=(both?pane(-1):'')+pane(i)
  for(const el of stage.children){
   let start=null,drag=false
   el.onpointerdown=e=>{start=[e.clientX,e.clientY,el.scrollLeft,el.scrollTop];drag=false;el.setPointerCapture(e.pointerId)}
   el.onpointermove=e=>{
    if(!start)return
    let dx=e.clientX-start[0],dy=e.clientY-start[1]
    if(Math.hypot(dx,dy)>8)drag=true
    if(el.classList.contains('big')&&drag){el.scrollLeft=start[2]-dx;el.scrollTop=start[3]-dy}
   }
   el.onpointerup=e=>{
    if(!start)return
    const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
    if(!full&&!el.classList.contains('big')&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){advance(dx<0?1:-1);return}
    if(drag||Math.hypot(dx,dy)>8)return
    const r=el.querySelector('.fPrint').getBoundingClientRect()
    zoom(el,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
   }
   el.onpointercancel=()=>{start=null}
   el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom(el)}}
   el.onclick=e=>{if(e.detail===0)zoom(el)}
  }
  tip()
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.id
  if(k==='close')box.close()
  if(k==='prev'||k==='next')advance(k==='next'?1:-1)
  if(/^[0-5]$/.test(k)){i=+k;draw()}
  if(k==='both'){both=!both;draw()}
  if(k==='zoom')zoom(stage.lastElementChild)
  if(k==='pick'){box.close();pick(i)}
 }
 box.onkeydown=e=>{if(!full&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}}
 box.onclose=()=>box.remove()
 document.body.append(box);box.showModal();draw()
}
