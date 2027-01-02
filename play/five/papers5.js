// 五章の資料と、五章の調査の箱。五章と資料室が、同じ紙を見る。
import {shots,box5} from './plot.js?5'
import {box as box4} from '../four/plot.js?6'
import {paper as paper4,slip,row,ring} from '../four/papers4.js?3'
// 四章までの紙に、五章の紙を足す。[名前, 棚（6は書庫）, 引き出し]
export const box={...box5,...Object.fromEntries(Object.entries(box4).filter(([k])=>k!=='fuda').map(([k,[n,c,,d]])=>[k,[n,d?6:c,d]])),fudan:['直した札',4]}
export const photo=(k,rev=false,cls='')=>'<span class="foto '+(rev?'rev ':'')+cls+'"><img src="play/five/asa-'+k+'.webp?2" alt="'+(k==='d'?'川の下の段に立つ徳蔵さんの後ろ姿。右の肩につぎ当て。九四年二月三日、六時十六分の焼きこみ':shots[k].alt[rev?1:0])+'" draggable="false"></span>'
export const tegami='<article class="paper hand"><p>二月三日、朝。</p><p>三十年、通りに背を向けて、ここに立ってきた。店をしまう前に、いつもの景色を二枚。</p><p>三好さんに呼ばれて、外でもう一枚。</p><p>魚屋の大きな時計には、数字がない。</p><p class="sign">理髪　湯浅</p></article>'
export const five={
 uwasa:()=>'<article class="paper hand"><small>調査手帳　　町の聞き書き　小野寺</small><h3>二月三日の朝のこと</h3><p>前の晩、徳蔵さんと源一さんは、食堂でどなり合っていた。</p><p>床屋の湯浅さんの写真に、二人が写っていた。橋のほうへ歩く徳蔵さん。その後を、走る源一さん。</p><p>川の観測所の西野さんの写真に、下の段に立つ徳蔵さんが写っていた。</p></article>',
 sanmai:()=>'<div class="three5">'+['a','b','c'].map(k=>photo(k)).join('')+'</div>'+tegami,
 saku:()=>slip('工事のお知らせ','夕凪町役場　土木係　戸川','<p>二月三日（木）　午前六時から、六時半まで。</p><p>川べりの道を、二か所、柵で止めます。</p><p>一、食堂の裏と、魚屋の裏のあいだ。<br>二、下の段と、菓子店の裏のあいだ。</p>'),
 kansoku:()=>photo('d')+'<article class="paper hand"><small>夕凪川　観測所　　西野</small><p>水の高さを見るため、毎朝、同じ場所から写す。</p><p>二月三日。下の段に、食堂の徳蔵さん。一人だった。</p></article>',
 nohin:()=>slip('納品控え　二月三日（木）','魚屋　三好','<table>'+row('五時半','いわし、三箱。裏で受け取り')+row('六時五分','氷、四箱。表で受け取り。床屋の湯浅さんを呼んで、店先を一枚、撮ってもらう')+'</table><p class="rule4">川べりの柵は、六時から。役場の戸川さんより。からの台車は、店の中を通して、表へ返すこと。</p>'),
 kirikae2:()=>slip('放送　切りかえ簿','二月三日（木）','<table><tr><th>時刻</th><th>したこと</th><th>印</th></tr><tr><td>六時</td><td>朝のお知らせの線を、入れる</td><td>'+ring('げ')+'</td></tr><tr><td>六時二十分</td><td>切る</td><td>'+ring('ち')+'</td></tr></table><p class="rule4">きまり　線を入れた人は、切る人が来るまで、機械の前をはなれないこと。</p>'),
 fudan:()=>'<article class="plate"><small>展示　四十一</small><h3>四分間の放送</h3><p>平成六年四月十二日。会合のために、<b>小野寺　透</b>がつないだ声を、<b>黒澤澄江</b>が本物と思い、町へ流した。</p><p><b>早瀬千景</b>は、四分後に止めた。</p></article>',
 techo:()=>'<div class="techo"><small>手帳　　清水徳蔵</small><p>道が足りない</p></div>'
}
export const paper=k=>five[k]?five[k]():paper4(k)
