// 四章の資料と町の模型。四章と五章が、同じ紙を見る。
import {places} from './plot.js?5'
import {at,tall} from './mokei.js?3'
import {docs,cassette} from '../papers.js?2'
import {picture} from '../film.js'
import {notes} from '../plot.js?6'
// 町の模型。on を渡すと、場所を押して選べる。pins は [場所, 印]。
export function map(on,pins=[]){
 const tag=([k,[n,ok]])=>{
  const [x,y]=at[k],live=on&&ok,sel=on===k,w=n.length*38+30,h=56,ty=y-78
  return '<g class="tag'+(sel?' sel':ok?'':' dim')+'"'+(live?' data-place="'+k+'" role="button" tabindex="0" aria-pressed="'+sel+'" aria-label="'+n+'"':'')+'>'+(live?'<rect x="'+(x-Math.max(w/2,82))+'" y="'+(ty-8)+'" width="'+Math.max(w,164)+'" height="150" fill="transparent"/>':'')+
  '<path class="pole" d="M'+x+' '+(ty+h)+'V'+(y+4)+'"/><rect class="plate4" x="'+(x-w/2)+'" y="'+ty+'" width="'+w+'" height="'+h+'" rx="4"/><text x="'+x+'" y="'+(ty+41)+'">'+n+'</text></g>'}
 const pin=([k,t])=>{const [x,y]=at[k];return '<g class="pin4" transform="translate('+x+' '+(y-76)+')"><path d="M0 0C-44 -50 -38 -96 0 -96S44 -50 0 0Z"/><text y="-44">'+t+'</text></g>'}
 return '<figure class="mokei" style="--wide:'+(1000/tall).toFixed(3)+'"><img src="play/four/mokei.webp?3" alt="" draggable="false"><svg viewBox="0 0 1000 '+tall+'" role="group" aria-label="夕凪町の模型。川の北に、小学校、神社、その隣に製材所。川の南に、食堂、その前に庭、魚屋、菓子店、床屋、町民集会所、音響堂、その隣に井戸、早瀬家">'+Object.entries(places).map(tag).join('')+pins.map(pin).join('')+'</svg></figure>'
}
export const slip=(t,sub,body)=>'<article class="paper form"><h3>'+t+'</h3><small>'+sub+'</small>'+body+'</article>'
export const row=(a,b)=>'<tr><th>'+a+'</th><td>'+b+'</td></tr>',ring=t=>'<b class="maru">'+t+'</b>'
export const fresh4={
 fuda:()=>'<article class="plate"><small>展示　四十一</small><h3>偽りの放送</h3><p>平成六年四月十二日。放送担当の早瀬千景が、黒澤源一の移転同意を発表。四分後に取り消した。</p></article>',
 chizu:()=>map()+'<p class="note4">資料館の展示。もとの住民の話をもとに、平成六年の町を組み立てた模型。</p><p class="note4 mio">みお「テーブルが出たままだ。これじゃ、縄跳びできないな」</p>',
 gakkyu:()=>slip('学級だより　一年一組','夕凪小学校　平成六年一月','<p>お昼休みは、校庭で、大なわの練習をしています。めあては、つづけて三十回。</p><p>二月二日のお昼休みに、校庭で、みんなで豆をまきます。六年生の、原先生の組も、いっしょに校庭を使います。</p><p class="kids"><small>ひとこと日記から</small><br>おかあさんは、五じに ほうそうを します。だから、おむかえは いつも さいごです。　　<b>はやせ みお</b></p>'),
 sagyo:()=>slip('作業票','黒澤音響堂','<table>'+row('日','四月十二日（火）　午後三時四十分')+row('作業','控えのテープを切って、つなぐ')+row('使い道','会合で聞かせる')+row('印',ring('と'))+'</table>'),
 kirikae:()=>slip('放送　切りかえ簿','四月十二日（火）','<table><tr><th>時刻</th><th>したこと</th><th>印</th></tr><tr><td>十二時〇〇分</td><td>お昼のお知らせ</td><td>'+ring('ち')+'</td></tr><tr><td>十六時十七分</td><td>音響堂の線を、町へつなぐ</td><td>'+ring('す')+'</td></tr><tr><td>十六時二十一分</td><td>切る。取り消しのお知らせ</td><td>'+ring('ち')+'</td></tr></table><p class="rule4">きまり　線を入れた人は、切る人が来るまで、機械の前をはなれないこと。</p>'),
 hagaki:()=>'<article class="paper hand"><h3>謹賀新年</h3><p>音のことなら、何でもご相談ください。</p><p>店の裏は、いつも開けてあります。近道に、どうぞ。</p><p>平成六年　元旦</p><p class="sign">黒澤音響堂　　店主　黒澤源一<br>妻　澄江<br>見習い　小野寺</p></article>',
 annai:()=>slip('音の記録　住民写真展','令和八年八月十七日　午後五時','<p>夕凪町郷土資料館</p><p>もとの住民のみなさん。写真と思い出を、お持ちください。</p><p class="sign">館長　小野寺　透</p>'),
 shashin:()=>'<div class="print">'+picture(-1)+'</div><article class="paper hand"><small>平成六年八月十七日　　時計の前で</small><p>'+notes[0]+'</p><p>'+notes[1]+'</p></article>',
 niwa:()=>'<article class="paper hand"><small>調査手帳　　みおさんの話</small><h3>食堂の庭</h3><p>お昼は、庭いっぱいにテーブルが出て、外でコロッケを食べた。</p><p>夕方になると、最後のお客さんが立つのを待って、みんなで縄跳びをした。</p></article>',
 nifuda:()=>'<article class="paper hand"><small>菓子店の棚の脚に</small><h3>清水徳蔵</h3><p>図面のため、冬に採寸</p></article>',
 tape3:()=>'<div class="obj">'+cassette('二月三日　放送用','カセットテープ')+'</div><article class="paper hand"><small>調査手帳　　二月二日の午後四時に録られていた</small><p>聞こえた音　　豆腐屋のラッパ。鉢を重ねる音。下校の歌。</p><p>咳。短く、短く、長く。……徳蔵さんの咳。</p></article>',
 hikae:()=>'<div class="paper hikae"><img class="sheetimg" src="play/two/hikae.webp" alt="建具引き取り控え。町民集会所。三つの部屋の、ふすま、障子、畳が運び出された"></div>',
 shokudo:()=>docs.shoku,
 nisshi:()=>slip('日誌','夕凪製材所　平成五年','<table>'+row('二月一日（月）','杉、二十本。機械、異常なし')+row('二月二日（火）','杉、十二本。桶屋へ板を届ける')+row('二月三日（水）','節分。毎年のとおり、機械を止めて、神社でおにの役。豆がいたい')+row('二月四日（木）','杉、十八本')+'</table>'),
 rokunen:()=>slip('学年だより　六年','夕凪小学校　担任　原　　平成六年二月','<p>卒業の記念に、巣箱を三十こ作り、町のあちこちに残していきます。</p><p>今週は、お昼休みに、校庭のすみで、のこぎりの仕事をしています。材木は、製材所の守田さんにいただきました。</p>'),
 kashidashi:()=>slip('貸し出し帳','黒澤音響堂　　小型の録音機（編みひも付き）一台','<table>'+row('一月二十六日','早瀬千景さん。夕方だけ。みおちゃんの帰り道を録る。お知らせは入れない。電池切れで、途中まで')+row('二月二日','早瀬千景さん。朝から晩まで。お知らせを、放送室ではなく、町で読む')+row('八月十日','早瀬千景さん。まだ戻らず')+'</table><p class="rule4">放送室の機械は、外へ持ち出せません。外で録る時は、これをどうぞ。</p>'),
 demae:()=>slip('出前帳','食堂　清水','<table>'+row('二月一日','診療所　うどん二つ')+row('二月二日','お昼、校庭へ。巣箱の六年生に、コロッケ三十。お代はいらない')+row('二月二日','夕方、集会所へ。お茶とおにぎり')+'</table>'),
 sakana:()=>'<article class="paper hand"><h3>荷受けの時間</h3><p>火曜と木曜の朝は、五時から七時まで、表も裏も戸を開けています。</p><p>氷で、足もとがぬれています。お気をつけて。</p><p class="sign">魚屋　三好</p></article>',
 yoyaku:()=>slip('予約帳　二月三日（木）','理髪　湯浅','<table>'+row('七時','清水徳蔵さん。「少し歩いてから行く」とのこと')+row('九時','診療所の先生')+row('三時','子ども二人')+'</table>'),
 oni:()=>'<article class="paper hand"><small>世話役　宮下　　平成六年</small><h3>節分の覚え書き</h3><p>おにの役、製材所の守田さんが、今年は引っ越しの荷づくりで、できないとのこと。</p><p>張り紙を出したら、その日のうちに、食堂の徳蔵さんが来てくれた。「いちど、やってみたかった」と。</p></article>',
 bin:()=>'<article class="paper hand"><h3>空きびん　引き取ります</h3><p>ラムネのびんは、戸口の木箱へ。夜でも、どうぞ。</p><p>からん、と鳴ったら、あしたの朝、十円。</p><p class="sign">菓子店　朝倉</p></article>',
 kayoi:()=>slip('通い帳','豆腐屋　小田','<table>'+row('早瀬さん','水曜。もめん一丁。放送が終わってから、六時すぎ')+row('黒澤さん','土曜。あぶらあげ三枚')+row('清水さん','水曜と土曜。もめん八丁')+'</table>')
}
export const paper=k=>(fresh4[k]||(()=>docs[k]))()
