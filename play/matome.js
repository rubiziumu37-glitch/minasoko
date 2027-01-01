// 章の終わりの穴埋め。分かったことを、遊ぶ人が自分の手で文にする。三章から使う。
// text の {名前} が空らん。bank は、それぞれ先頭が正解。画面では順番をまぜる。
const button=(act,txt,cl='')=>'<button class="'+cl+'" data-act="'+act+'">'+txt+'</button>'
export const bun=(c,ans,live=true)=>'<article class="paper ana"><small>'+c.head+'</small>'+c.text.map(p=>'<p>'+p.replace(/\{(\w+)\}(。?)/g,(_,k,m)=>'<span>'+(live?'<button data-ana="'+k+'" class="'+(ans[k]?'in':'')+'"'+(ans[k]?'':' aria-label="空らん"')+'>'+(ans[k]||'　　？　　')+'</button>':'<b>'+c.bank[k][0]+'</b>')+m+'</span>')+'</p>').join('')+'</article>'
export const matome=(c,ans,done,extra='')=>'<section class="bench"><div class="ask"><h2>'+c.title+'</h2><p>'+c.lead+'</p></div><div class="board solo ana5" id="ana">'+bun(c,ans)+'</div><div class="tools4">'+extra+button('mato','二人に話す','gold')+'</div><div class="consult">'+button('prev','会話に戻る')+button('mhint','二人に聞く')+(done?button('next','解決後へ','gold'):'')+'</div></section>'
const maze=s=>[...s].reduce((a,c)=>(a*31+c.codePointAt(0))%9973,7)
export const goban=(c,k,now)=>'<div class="files goban">'+[...c.bank[k]].sort((a,b)=>maze(a)-maze(b)).map(w=>'<button data-goban="'+w+'" class="'+(w===now?'in':'')+'">'+w+'</button>').join('')+'</div>'
// どこがちがうかは言わない
export function judge(c,ans){
 const K=Object.keys(c.bank)
 if(K.some(k=>!ans[k]))return ['みお','「まだ、空いている所があります」']
 return K.every(k=>ans[k]===c.bank[k][0])?null:['小野寺','「まだ、合わない所があるようです。もう一度、初めから読んでみましょう」']
}
export const nayami=(c,ans)=>Object.keys(c.bank).find(k=>ans[k]!==c.bank[k][0])||Object.keys(c.bank)[0]
