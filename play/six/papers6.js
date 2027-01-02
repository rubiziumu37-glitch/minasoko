// 六章の資料と、六章の調査の箱。六章と資料室が、同じ紙を見る。
import {box6} from './plot.js?2'
import {box as box5,paper as paper5,five} from '../five/papers5.js?2'
import {slip,row} from '../four/papers4.js?3'
import {picture} from '../film.js'
export const box={...box6,...box5}
// 引っこし先の図面。michi を渡すと、足りなかった道を赤で描き足す。
export const zumen=(michi=false)=>{
 const r=(x,y,w,h,t)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'+(t?'<text x="'+(x+w/2)+'" y="'+(y+h/2+13)+'" class="kou">'+t+'</text>':'')
 let desks='';for(let j=0;j<4;j++)for(let i=0;i<2;i++)desks+='<rect x="'+(34+i*44)+'" y="'+(100+j*40)+'" width="30" height="20"/>'
 return '<svg class="zumen" viewBox="0 0 420 340" role="img" aria-label="引っこし先の図面。まん中に東西の通り。北の左が甲、右が乙。南の左が丙、右が丁。西のはしに空き地があり、四角が八つ描いてある。北に荷の口、南に家への小道。'+(michi?'赤い線が二本。荷の口から乙の中を通って通りへ。空き地から丙の中を通って小道へ':'')+'"><g fill="none" stroke="#2c4a66" stroke-width="2.4">'+
 '<path d="M132 58H408M132 292H408M132 158H408M132 190H408" stroke-dasharray="1 0"/>'+r(22,84,98,184)+r(146,82,104,68,'甲')+r(284,82,104,68,'乙')+r(146,200,104,68,'丙')+r(284,200,104,68,'丁')+'</g><g fill="none" stroke="#2c4a66" stroke-width="1.7">'+desks+'</g>'+
 (michi?'<g fill="none" stroke="#c4301c" stroke-width="6" stroke-linecap="round"><path d="M336 52V172"/><path d="M76 176L198 234V296"/></g>':'')+
 '<g class="ji6"><text x="71" y="76">空き地</text><text x="270" y="180">通り</text><text x="336" y="42">荷の口</text><text x="200" y="316">家への小道</text><text x="396" y="26" class="kita">北↑</text></g></svg>'
}
const NEGAI=['箱を洗って、ほす所','外で、みんなで食べる所','川の荷が、表へぬけられる所','なわの端を、結べる所','ぬれずに、家へ帰れる所','しろが、来る所']
export const six={
 negai:()=>'<article class="paper hand"><small>聞き取り帳　　清水徳蔵</small><h3>なくしたくない場所</h3><ol class="negai6">'+NEGAI.map(t=>'<li>'+t+'</li>').join('')+'</ol><p class="rule4">だれの、どこの話かは、書かない。約束。</p></article>',
 zumen:()=>'<article class="paper zupaper"><small>引っこし先の図面　（下書き）　　清水徳蔵</small>'+zumen()+'<p class="hand">四軒とも、いままでどおりに。</p></article>',
 zumen2:()=>'<article class="paper zupaper"><small>引っこし先の図面</small>'+zumen(true)+'</article>',
 henji:()=>slip('空き地について','夕凪町役場　移転係　　平成六年一月','<p>清水徳蔵　さま</p><p>引っこし先の商店街に取れる空き地は、<b>一つ</b>です。広さは、いまの食堂の庭と、だいたい同じです。</p>'),
 mizu:()=>slip('庭の水道　使う人','食堂　清水','<table>'+row('朝','三好さん。木箱')+row('昼','うち。どんぶり')+row('夕方','ころんだ子。ひざ')+'</table><p class="rule4">木箱は、お昼までに、しまってもらうこと。</p>'),
 fuutou:()=>'<div class="fuutou"><p>千景さんには、<br>聞かせないで</p><small>文江</small></div>',
 fumie:()=>'<article class="paper hand"><p>千景さんのせいではありません。</p><p>あの人は、うれしそうでした。</p><p>やっと、いい地図になる、と。</p><p class="sign">清水文江</p></article>',
 ura:()=>'<div class="ura6"><div class="print">'+picture(-1)+'</div><article class="paper hand"><p>右の卓の録音機から、編みひもが垂れている。</p></article></div>'
}
export const paper=k=>six[k]?six[k]():paper5(k)
