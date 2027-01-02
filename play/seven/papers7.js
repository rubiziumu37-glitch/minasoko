// 七章の資料と、七章の調査の箱。七章と資料室が、同じ紙を見る。
import {box7,oto,GOJI,OWARI,LONG} from './plot.js?1'
import {box as box6,paper as paper6,six} from '../six/papers6.js?2'
import {slip} from '../four/papers4.js?3'
import {cassette} from '../papers.js?2'
import {memo} from '../memo.js'
export const box={...box7,...box6}
const te=(who,...p)=>'<article class="paper hand"><small>八月十七日　　'+who+'</small>'+p.map(t=>'<p>'+t+'</p>').join('')+'</article>'
// 編みひもの録音機。naka は、入っているカセットの面（omote、ura、kara）
export const TAPE={omote:()=>cassette('八月十七日　祭り','カセットテープ。表。八月十七日、祭り'),ura:()=>cassette('','カセットテープ。裏。何も書いていない')}
export const rokuonki=(cls='',naka='omote')=>'<figure class="rok7 '+cls+'"><img src="play/seven/rokuonki.webp?1" alt="編みひもの付いた、小さな録音機。黒澤音響堂、貸し出し用" draggable="false">'+(naka==='kara'?'':'<div class="kubo7">'+TAPE[naka]()+'</div>')+'<i class="futa7"></i></figure>'
// 音の帯。m は聞いた所（0.5秒ごと）
const tsuzuki=(s,f)=>{let d='';for(let i=0;i<s.length;){if(!f(i)){i++;continue}let j=i;while(j<s.length&&f(j))j++;d+='M'+i+' 0h'+(j-i)+'v1h-'+(j-i)+'z';i=j}return d}
export const obi=(k,m='1'.repeat(100))=>{const n=oto[k].naru;return '<svg class="obi7" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path class="nashi" transform="translate(0 4.4) scale(1 1.2)" d="'+tsuzuki(n,i=>m[i]==='1'&&n[i]==='0')+'"/><path class="ari" transform="translate(0 1) scale(1 8)" d="'+tsuzuki(n,i=>m[i]==='1'&&n[i]==='1')+'"/></svg>'}
export const hoso=()=>'<div class="jiku7"><span></span><div><b style="left:'+GOJI/LONG*100+'%">五時</b><i style="left:'+GOJI/LONG*100+'%;width:'+(OWARI-GOJI)/LONG*100+'%">放送</i></div></div>'
export const tate=(t=null)=>'<div class="tate7" aria-hidden="true"><i class="goji7" style="left:'+GOJI/LONG*100+'%"></i>'+(t===null?'':'<i class="hari7" id="hari" style="left:'+t/LONG*100+'%"></i>')+'</div>'
const WHO='早瀬千景と、七歳のみお'
export const seven={
 kimari7:()=>slip('お使いになる方へ','黒澤音響堂　　貸し出し用の録音機','<p>一、録音は、赤い印。止めるときは、四角い印。</p><p>一、録音のときは、表が終わると、ひとりでに裏へまわり、続きを録ります。</p><p>一、ひもは、首からさげてください。</p>'),
 hoso:()=>'<article class="paper hand hoso7"><small>町内放送　　平成六年八月十七日　午後五時</small><p>迷子のお知らせです。</p><p>早瀬みおさん、早瀬みおさん。</p><p>この放送をお聞きでしたら、<br>お迎えに来てください。</p></article>',
 asa7:()=>te('菓子店　朝倉','ラムネ、四十八本。井戸の水で冷やす。','五時の放送のあいだ、栓をぬかない。','子どもたちにも、待ってもらう。'),
 oda7:()=>te('豆腐屋　小田','集会所の前で売る。この町では、これで終わり。','五時、口をつけない。放送がすむまで。'),
 kuro7:()=>te('音響堂　黒澤','五時、線を入れる。','役場の機械は、先週、集会所の物置へ移した。ここから町じゅうへ流れる。','終わるまで、動かない。'),
 shimi7:()=>te('食堂　清水文江','店は、あの人の図面のとおりに並べる。まん中は、あけておく。','五時、火を落とす。放送のあいだは、重ねない。'),
 toga7:()=>te('役場　土木係　戸川','荷物のトラック、四台。夕方、集会所の裏へ。','五時、橋の手まえで止める。放送がすんだら、渡る。'),
 nishi7:()=>te('観測所　西野','けさ六時、水の高さ、もとに戻る。','きょうで、毎朝の写真は終わり。フィルムは、資料館へ。'),
 hara7:()=>te('小学校　原','縄の子たちへ。','五時になったら、端を持つ人は、そっと下に置く。','時計の前を、あけること。'),
 miya7:()=>te('世話役　宮下','五時、ばちは帯に。','源一さんが、一軒ずつ、頭を下げに来た。','わけは、言わない。「五時だけ」と。'),
 miyo7:()=>te('魚屋　三好','氷、二箱。冷やし物の台へ。','割るのは、五時の放送のあと。'),
 mori7:()=>te('製材所　守田','店の台が、ぐらつく。昼から、なおして回る。','五時、腰の袋をおろす。放送のあいだは、手ぶらで立っている。'),
 yuasa7:()=>te('床屋　湯浅さんの鏡','引き取り手が決まるまで、集会所であずかる。','十七日は、物置の、機械の前に立てかけておく。','うちの人、ふり向けないから。').replace('</article>','<p class="sign">黒澤澄江</p></article>'),
 tegami7:()=>'<article class="paper tegami7"><p>ほうそう、</p><p>かわって。</p><p>おかあさんを</p><p>むかえに　いく。</p></article>',
 kaijo7:()=>{
  const r=(x,y,w,h,t,c='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" class="'+c+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2+7)+'">'+t+'</text>'
  return '<article class="paper kaijo7"><small>八月十七日　　町民集会所　　店のならび</small><svg viewBox="0 0 420 300" role="img" aria-label="集会所の図。西の壁に時計と菓子店。北に金魚。東に食堂。南に放送の卓。まん中は空いている。南東のすみに物置。物置から、まん中を通って、時計の前まで、赤い線"><rect x="8" y="8" width="404" height="284" class="kabe"/><circle cx="196" cy="150" r="74" class="wa"/>'+
  r(14,92,40,116,'','dai')+'<text x="34" y="128" class="tatej">菓</text><text x="34" y="154" class="tatej">子</text><text x="34" y="180" class="tatej">店</text>'+r(136,14,120,38,'金魚','dai')+r(352,70,54,104,'','dai')+'<text x="379" y="116" class="tatej">食</text><text x="379" y="142" class="tatej">堂</text>'+r(118,248,120,38,'放送の卓','dai')+r(318,214,92,76,'物置','mono')+
  '<circle cx="76" cy="150" r="17" class="tokei"/><path d="M76 150V138M76 150l6 9" class="harik"/><text x="196" y="157" class="aki">空けておく</text>'+
  '<path d="M330 236C286 214 262 196 226 188S150 178 112 166" class="aka"/><path d="M124 157l-16 8 14 11" class="aka"/><text x="300" y="203" class="akaji">みお</text><text x="122" y="140" class="akaji">千景</text></svg></article>'},
 kami7:()=>memo(7,'黒澤源一'),
 kami8:()=>'<article class="kami"><small>写真に添える説明</small><p>平成六年八月十七日、夕方五時。</p><p>町民集会所にて。</p><p>手をつないでいるのは、'+WHO+'。</p><p>放送の声は、前もって録った千景の声。</p><p>その声を流したのは、<b>黒澤源一</b>。</p><p>なぜなら、<b>七歳のみお</b>に、<b>「お母さんを迎えに行きたい」</b>と、頼まれたから。</p></article>',
 rokuonki:()=>rokuonki(),
 mawaru:()=>rokuonki('mawaru7'),
 obi:()=>'<div class="ban7 sumi7">'+hoso()+Object.keys(oto).map(k=>'<div class="oto7'+(k==='higu'?' nokoru':'')+'"><span>'+oto[k].t+'</span>'+obi(k)+'</div>').join('')+tate()+'</div>'
}
export const paper=k=>seven[k]?seven[k]():paper6(k)
