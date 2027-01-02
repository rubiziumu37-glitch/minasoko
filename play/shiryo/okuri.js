// ゲームから資料室へ、いまの箱の中身を送る。と、ゲームの中で二枚をならべる部品。
// 送る物は「章・四章の後半か・開けた引き出しの名前」だけ。住所の # の後ろに書くので、どこのサーバーにも送られない。
import qrcode from './qrcode.mjs'
// 引き出しの番号。前に配ったQRコードが読めなくなるので、並びは変えず、後ろに足すだけにする。
export const BAN=['朝倉','小田','黒澤','清水','早瀬','原','宮下','三好','守田','湯浅','戸川','西野','kirikae2','朝倉7','小田7','黒澤7','清水7','戸川7','西野7','原7','宮下7','三好7','守田7','湯浅7','tegami7']
export const chijime=open=>BAN.reduce((a,n,i)=>open.includes(n)?a+2**i:a,0).toString(36)
export const modosu=t=>{const v=parseInt(t,36)||0;return BAN.filter((n,i)=>Math.floor(v/2**i)%2)}
export const juusho=(c,s=0,open=[])=>new URL('shiryo.html#c='+c+'&s='+s+'&o='+chijime(open),location.href).href
export function qr(url){
 const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount();let d=''
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'
 return '<svg class="qr" viewBox="0 0 '+(n+8)+' '+(n+8)+'" role="img" aria-label="資料室を開くQRコード" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#111"/></svg>'
}
export const nidai=(c,s,open)=>{const u=juusho(c,s,open);return '<div class="nidai">'+qr(u)+'<div><p>もう一台のスマホやパソコンで、この印を読む。いま箱にある資料だけが、ならびます。</p><p><small>後から見つけた資料は、もう一度読むと足されます。</small></p><a href="'+u+'" target="_blank" rel="noopener">この画面の機械で開く</a></div></div>'}
export const futatsu=(a,b)=>'<div class="futatsu"><div>'+a+'</div><div>'+b+'</div></div>'
