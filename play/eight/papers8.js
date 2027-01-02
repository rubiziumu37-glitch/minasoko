// 終章の資料と、終章の調査の箱。終章と資料室が、同じ紙を見る。
import {box8,michi,JUN,KAN} from './plot.js?2'
import {at,tall} from './yoru.js?1'
import {at as at6,tall as tall6} from '../six/atarashii.js?1'
import {box as box7,paper as paper7} from '../seven/papers7.js?2'
import {slip} from '../four/papers4.js?3'
import {cassette} from '../papers.js?2'
export const box={...box8,...box7}
// 夜の町。on で場所を押せる。pins は [場所, 番号]、aka は明かりのついた場所、zen で町じゅう、sen は道
export const places={koutei:'小学校',hashi:'橋',jinja:'神社',seizai:'製材所',shoku:'食堂',niwa:'食堂の庭',uoya:'魚屋',kashi:'菓子店',toko:'床屋',shukai:'集会所',onkyo:'音響堂',ido:'井戸',ie:'早瀬家'}
const WA={koutei:[17,10],hashi:[7,8],niwa:[15,8],kashi:[13,9],ido:[9,9],onkyo:[14,10],ie:[15,10]}   // 明かりの広がり（％）
const akari=k=>{const [x,y]=at[k],[a,b]=WA[k],m='radial-gradient(ellipse '+a+'% '+b+'% at '+x/10+'% '+(y/tall*100).toFixed(1)+'%,#000 42%,#0000 100%)';return '<img class="hi8" data-hi="'+k+'" src="play/eight/akari.webp?1" alt="" draggable="false" style="-webkit-mask-image:'+m+';mask-image:'+m+'">'}
const MICHI=['koutei','m1','hashi','m2','m3','niwa','m3','m4','m5','ido','onkyo','ie']
const sen=(p,c)=>'<polyline class="'+c+'" points="'+p.map(k=>at[k].join()).join(' ')+'"/>'
export function yoru({on=false,ima='',pins=[],aka=[],zen=false,michi=false,cls=''}={}){
 const ki=k=>k==='hashi'?[at.hashi[0],at.hashi[1]+48]:at[k]                       // 橋の札は、小学校の札と重なるので下げる
 const tag=([k,n])=>{const [x,y]=ki(k),w=n.length*42+28,ty=y-70;return '<g class="tag'+(ima===k?' sel':'')+'" data-place="'+k+'" role="button" tabindex="0" aria-pressed="'+(ima===k)+'" aria-label="'+n+'"><rect x="'+(x-Math.max(w/2,70))+'" y="'+(ty-8)+'" width="'+Math.max(w,140)+'" height="128" fill="transparent"/><path class="pole" d="M'+x+' '+(ty+54)+'V'+(y+6)+'"/><rect class="plate4" x="'+(x-w/2)+'" y="'+ty+'" width="'+w+'" height="54" rx="4"/><text x="'+x+'" y="'+(ty+41)+'">'+n+'</text></g>'}
 const pin=([k,t])=>{const [x,y]=on?ki(k):at[k];return '<g class="pin4" transform="translate('+x+' '+(y-(on?62:0))+')"><path d="M0 0C-44 -50 -38 -96 0 -96S44 -50 0 0Z"/><text y="-44">'+t+'</text></g>'}
 return '<figure class="mokei yoru8 '+cls+'" style="--wide:'+(1000/tall).toFixed(3)+'"><img src="play/eight/kurai.webp?1" alt="" draggable="false"><div class="hikari8">'+Object.keys(WA).map(k=>akari(k).replace('class="hi8"','class="hi8'+(aka.includes(k)?' tsuita':'')+'"')).join('')+'<img class="hi8 zen'+(zen?' tsuita':'')+'" src="play/eight/akari.webp?1" alt="" draggable="false"></div><svg viewBox="0 0 1000 '+tall+'" role="group" aria-label="水の底の、夜の町">'+(michi?sen(MICHI.slice(0,6),'usui8')+sen(MICHI.slice(5),'suji')+sen(MICHI.slice(5),'suji2'):'')+(on?Object.entries(places).filter(([k])=>k!=='ie').map(tag).join(''):'')+pins.map(pin).join('')+(michi?[['niwa','庭',-70,0],['onkyo','音響堂',150,-20],['ie','家',0,30]].map(([k,t,a,b])=>fuda(at[k][0]+a,at[k][1]+b-30,t)).join(''):'')+'</svg></figure>'
}
const fuda=(x,y,t)=>{const w=t.length*44+26;return '<g><rect class="plate4" x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="56" rx="4"/><text x="'+x+'" y="'+(y+42)+'">'+t+'</text></g>'}
const M6=['niwa','hei','michi_h']
const machi=()=>'<figure class="mokei machi8" style="--wide:'+(1000/tall6).toFixed(3)+'"><img src="play/six/yu.webp?1" alt="" draggable="false"><svg viewBox="0 0 1000 '+tall6+'" role="img" aria-label="引っこし先の町の、夕方の道。空き地から、音響堂の中を通って、家への小道へ"><polyline class="suji" points="'+M6.map(k=>at6[k].join()).join(' ')+'"/><polyline class="suji2" points="'+M6.map(k=>at6[k].join()).join(' ')+'"/>'+fuda(at6.niwa[0],at6.niwa[1]-90,'庭')+fuda(at6.hei[0]+190,at6.hei[1]-20,'音響堂')+fuda(at6.michi_h[0],at6.michi_h[1]+20,'家へ')+'</svg></figure>'
export const TAPE8=()=>cassette('一月二十六日　帰り道','カセットテープ。一月二十六日、帰り道。千景の字')
const rokuonki=cls=>'<figure class="rok7 '+cls+'"><img src="play/seven/rokuonki.webp?1" alt="編みひもの付いた、小さな録音機" draggable="false"><div class="kubo7">'+TAPE8()+'</div><i class="futa7"></i></figure>'
export const eight={
 irai:()=>slip('録音の再生会　依頼票','夕凪町郷土資料館　　令和八年八月十七日','<table><tr><th>依頼者</th><td>黒澤源一</td></tr><tr><th>流す物</th><td>平成六年八月十七日の町内放送</td></tr></table><p>早瀬みおさんが来ている日に流すこと。</p><p>来ないなら、流さなくてよい。</p><p>放送の後、店の裏は開けておく。</p>'),
 michi8:()=>'<div class="obj">'+TAPE8()+'</div><article class="paper hand"><small>箱の裏　　千景の字</small><p>平成六年。電池切れで、鈴の所まで。</p><p>続きは、音響堂さんに。</p></article>',
 hagaki8:()=>'<article class="paper hand"><small>令和八年　夏</small><h3>閉店のお知らせ</h3><p>この高台に移って、三十二年。八月三十一日で、店をしまいます。</p><p>表の鈴が鳴ったら、出ます。</p><p>裏は、それまで、いつもどおり開けてあります。</p><p class="sign">黒澤音響堂　　黒澤源一</p></article>',
 mawaru8:()=>rokuonki('mawaru7'),
 kurai:()=>yoru(),
 tomoru:()=>yoru({cls:'tomoru'}),
 narabe:()=>'<div class="narabe8"><div>'+yoru({zen:true,michi:true})+'<p>水の底の町</p></div><div>'+machi()+'<p>引っこし先の町</p></div></div>'
}
// 資料館の壁の絵を、見えない人に伝える言葉。絵の中の紙と同じ（design/shiryokan.py）
export const SETSUMEI='額に入った、五時の写真。となりに、書き上がった説明の紙。平成六年八月十七日、夕方五時。町民集会所にて。手をつないでいるのは、早瀬千景と、七歳のみお。放送の声は、前もって録った千景の声。その声を流したのは、黒澤源一。なぜなら、七歳のみおに、「お母さんを迎えに行きたい」と、頼まれたから。'
export const paper=k=>eight[k]?eight[k]():paper7(k)
