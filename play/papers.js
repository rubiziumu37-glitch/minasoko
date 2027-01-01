// 町の書類。どの章からも、ここの同じ紙を見る。
const reel=(x,on)=>'<g class="reel" style="transform-origin:'+x+'px 98px"><circle cx="'+x+'" cy="98" r="17" fill="#efe9dc"/><circle cx="'+x+'" cy="98" r="9" fill="#2b2724"/>'+[0,60,120,180,240,300].map(a=>'<rect x="'+(x-1.6)+'" y="86" width="3.2" height="6" fill="#2b2724" transform="rotate('+a+' '+x+' 98)"/>').join('')+'</g>'
export const cassette=(label,alt,cut)=>'<svg class="cassette" viewBox="0 0 300 '+(cut?262:192)+'" role="img" aria-label="'+alt+'">'+
 (cut?'<path d="M92 184C86 236 150 214 168 232S214 246 236 226" fill="none" stroke="#1c120d" stroke-width="9"/><path d="M92 184C86 236 150 214 168 232S214 246 236 226" fill="none" stroke="#7a5038" stroke-width="6.5"/><path d="M231 219l12 13" stroke="#efe6cd" stroke-width="1.6"/>':'')+
 '<rect x="4" y="4" width="292" height="184" rx="11" fill="#3b3633"/><rect x="4" y="4" width="292" height="184" rx="11" fill="none" stroke="#6b625b" stroke-width="2"/>'+
 '<rect x="20" y="17" width="260" height="122" rx="5" fill="#efe4c8"/><path d="M20 61H280" stroke="#a94b36" stroke-width="3"/><text x="150" y="49" text-anchor="middle" font-size="25" fill="#2f2a25">'+label+'</text>'+
 '<rect x="62" y="72" width="176" height="52" rx="26" fill="#4a423c"/><rect x="118" y="80" width="64" height="36" rx="3" fill="#1c1816"/><path d="M118 80h28a30 30 0 0 1 0 36h-28z" fill="#5a3b2a"/>'+reel(92)+reel(208)+
 '<path d="M62 188L74 150H226L238 188Z" fill="#2d2926" stroke="#6b625b" stroke-width="1.5"/><circle cx="98" cy="172" r="5" fill="#120f0e"/><circle cx="202" cy="172" r="5" fill="#120f0e"/>'+[[16,16],[284,16],[16,176],[284,176]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#8b8178"/>').join('')+'</svg>'
export const docs={
 gogai:'<article class="paper news"><small>夕凪新聞　号外　　平成六年八月十六日</small><h3>夏祭り、開催中止</h3><p>台風の大雨で、会場の町民運動場が水につかった。あす十七日の夏祭りは、中止と決まった。</p><p>町として迎える、最後の夏祭りになるはずだった。</p></article>',
 nittei:'<article class="paper form"><h3>建物取りこわし日程</h3><small>平成六年　夕凪町役場</small><table class="days"><tr><td>中学校　体育館</td><td>六月二十日</td></tr><tr><td>公民館　ホール</td><td>七月十五日</td></tr><tr><td>小学校　体育館</td><td>八月五日</td></tr><tr><td>駐在所</td><td>八月二十四日</td></tr><tr><td>町民集会所</td><td>八月三十一日</td></tr><tr><td>役場</td><td>九月三十日</td></tr></table></article>',
 kairan:'<article class="paper hand"><h3>回覧　夏祭りのお知らせ</h3><small>七月二十八日</small><p>一、店は、菓子、金魚、食堂のほか。</p><p>一、盆踊りの輪は、石灰で大きく描きます。ことしは、みんなで一つの輪になりましょう。</p><p>一、浴衣でどうぞ。</p></article>',
 neko:'<article class="paper hand"><h3>ねこを さがしています</h3><p>なまえは しろ。みみの さきだけ くろいです。</p><p>ゆうがた、しょくどうの にわに よく きます。</p><p>ひっこしの日までに、みつけたいです。</p></article>',
 suido:'<article class="paper form"><h3>水道と電気を止める日</h3><small>夕凪町役場</small><p>八月三十一日　正午</p><p>井戸は、さいごの日まで使えます。</p></article>',
 log:'<article class="paper form"><h3>町民集会所　利用簿</h3><table><tr><th>日</th><td>八月十七日（水）</td></tr><tr><th>用件</th><td>のこりの建具、店の棚の引き取り</td></tr><tr><th>時間</th><td>午前九時から正午まで<br>→ 夕方まで延ばす</td></tr><tr><th>控え</th><td>運び出す前に、店の形に並べて見たいとの申し出。子ども大ぜい。湯、使う。</td></tr><tr><th>鍵</th><td><b class="maru">と</b></td></tr></table></article>',
 news:'<article class="paper news"><small>夕凪新聞　　平成六年二月七日</small><h3>清水徳蔵さん死去</h3><p>三日早朝、川ぞいで倒れているのが見つかった。食堂を営み、移転する店のまとめ役だった。</p><h3>移転の同意書、六日に届く</h3><p>清水さん本人の判がある同意書を、六日、家族が役場へ届けた。</p></article>',
 tofu:'<article class="paper hand"><h3>とうふ　あぶらあげ　おから</h3><p>水曜と土曜の夕方、ラッパを鳴らしてまわります。</p><p>お鍋か、ボウルを持って、出てきてください。</p><p>寒い日は、湯どうふをどうぞ。</p></article>',
 shoku:'<article class="paper hand menu3"><h3>子ども　コロッケ一つ　十円</h3><p>宿題がおわった子は、もう一つ。</p><p class="sign">食堂　徳蔵</p></article>',
 gakko:'<article class="paper form"><h3>学校だより　一月</h3><small>夕凪小学校</small><p>下校の歌は、平日の四時に流しています。</p><p>いまの「ふるさと」は、二月四日まで。七日からは、六年生のつくった歌になります。どうぞ、耳をすませてください。</p></article>',
 seizai:'<article class="paper form"><h3>ごあいさつ</h3><small>平成六年一月　夕凪製材所</small><p>一月末で、仕事を終えます。五十二年のあいだ、ありがとうございました。</p><p>毎日のサイレンでは、ごめいわくをおかけしました。</p><p class="sign">夕凪製材所　守田</p></article>',
 setsu:'<article class="paper hand"><h3>せつぶん　豆まき</h3><p>二月三日（木）　午後四時　神社にて</p><p>豆は、神社で用意します。おにの役を、ひとり、さがしています。</p><p class="sign">世話役　宮下</p></article>'
}
