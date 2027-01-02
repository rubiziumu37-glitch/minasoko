// 第六章の台詞。still は画面の中央に出す物。tape は [録音の始まり, 終わり]（秒）。
export const scenes=[
{art:9,name:'みお',line:'「『道が足りない』。……何の道だったんだろう」'},
{art:15,name:'小野寺',line:'「徳蔵さんは、引っこし先の町の図面を描いていました。これが、その下書きです」',still:'zumen'},
{art:13,name:'小野寺',line:'「だれの店がどこに入るかは、甲、乙、丙、丁としか書いていません」'},
{art:15,name:'小野寺',line:'「聞き取り帳もあります。町の人が、なくしたくない場所です」',still:'negai'},
{art:16,name:'みお',line:'「……だれの、どこの話か、書いてない」'},
{art:12,name:'小野寺',line:'「引っこしの話をしたと、知られたくない人がいました。町は、二つにわれていましたから。書かないと、約束したんです」'},
{art:15,name:'私',line:'「願いは、六つ。役場の返事は、『空き地は一つ』」',still:'henji'},
{art:11,name:'みお',line:'「六つの場所を、一つの空き地に？　……そんなの、むりですよね」',act:'調べる'},
{desk:1},
{art:16,name:'みお',line:'「……四つとも、食堂の庭だ」'},
{art:15,name:'私',line:'「六つの場所じゃない。同じ場所の、ちがう時刻だったんだ」',still:'ichinichi'},
{art:12,name:'小野寺',line:'「では、空き地は一つで、足りる。……四軒の店を、どこに置いたのでしょう」',act:'置いてみる'},
{desk:2},
{art:15,name:'私',line:'「全部の願いが、かなう。徳蔵さんの図面と、同じ形だ」',still:'machi'},
{art:16,name:'みお',line:'「じゃあ、できてたんだ。……なのに、どうして『足りない』の」'},
{art:15,name:'私',line:'「図面の空き地に、四角が八つ。……これは、いつの空き地だろう」',still:'zumen',act:'時計を回す'},
{desk:3},
{art:15,name:'みお',line:'「朝と夕方の道が、なかった。この図面、お昼の町だったんだ」',still:'zumen2'},
{art:13,name:'小野寺',line:'「もう一つ、書きかけのままの文があります。徳蔵さんは、なぜ川へ行ったのか」',act:'書いてみる'},
{desk:4},
{art:13,name:'小野寺',line:'「……文江さんの荷物に、もう一つ、封筒がありました。切られたテープの、続きです」'},
{art:15,name:'みお',line:'「『千景さんには、聞かせないで』……」',still:'fuutou'},
{art:12,name:'小野寺',line:'「私は、こちらだけ、聞きました。何のテープか、分からなかったので。……でも、みおさんに、私の口からは言えなかった」'},
{art:16,name:'みお',line:'「……聞かせてください」',act:'再生する'},
{art:6,name:'千景の声',line:'「徳蔵さん。この地図、何時ですか？」',tape:[0,7]},
{art:6,name:'千景の声',line:'「朝、通れた所が、夕方には通れないんです。うちの子は、夕方の町を帰ってくるから」',tape:[0,7]},
{art:6,name:'',line:'戸の閉まる音。\nテープは、まだ回っている。',tape:[7,13]},
{art:6,name:'徳蔵の声',line:'「……朝が、抜けてたな。明日、歩いてくる」',tape:[13,22]},
{art:11,name:'みお',line:'「母が、聞いたから。……だから、徳蔵おじさんは」'},
{art:15,name:'',line:'封筒には、紙が一枚、入っていた。',still:'fumie'},
{art:17,name:'みお',line:'「文江おばさん、疑われたまま、母を守ってくれてたんだ」'},
{art:0,name:'私',line:'源一さんのせいでも、千景さんのせいでもなかった。\n徳蔵さんは、朝の町を描きに行った。'},
{art:13,name:'小野寺',line:'「止め忘れたテープに、いちばん大事な声が残っていました」'},
{art:15,name:'私',line:'「……祭りの日にも、録音機が、回っていましたよね」',still:'ura'},
{end:true}
]
export const DESK=[1,2,3,4].map(n=>scenes.findIndex(s=>s.desk===n))

// 調査の箱に足す紙。[名前, 棚（7が六章）, 引き出し]
export const box6={negai:['徳蔵の聞き取り帳',7],zumen:['引っこし先の図面',7],henji:['役場の返事',7],techo:['徳蔵の手帳',5],mizu:['庭の水道の当番',6,'清水']}

// 一　六つの願い。need は、それぞれの組から一枚ずつ。
export const negai={
hako:{t:'箱を洗って、ほす所',place:'niwa',time:'asa',need:[['mizu']]},
taberu:{t:'外で、みんなで食べる所',place:'niwa',time:'hiru',need:[['niwa','chizu']]},
ni:{t:'川の荷が、表へぬけられる所',place:'uoya',time:'asa',need:[['sakana','nohin']]},
nawa:{t:'なわの端を、結べる所',place:'niwa',time:'yu',need:[['niwa']]},
nure:{t:'ぬれずに、家へ帰れる所',place:'onkyo',time:'yu',need:[['hagaki'],['kashidashi']]},
shiro:{t:'しろが、来る所',place:'niwa',time:'yu',need:[['neko']]}
}
export const PLACES={niwa:'食堂の庭',uoya:'魚屋の中',onkyo:'音響堂の中',ido:'井戸のそば',koutei:'小学校の校庭',jinja:'神社',shukai:'町民集会所',hashi:'橋の上'}
export const TIMES={asa:'朝',hiru:'お昼',yu:'夕方',yoru:'夜'}
const talk=(a,b)=>[a,b],covers=(need,got=[])=>need.every(g=>g.some(x=>got.includes(x)))
export function judge1({place={},time={},why={}}){
 const K=Object.keys(negai)
 if(K.some(k=>!place[k]||!time[k]))return talk('みお','「まだ、場所か時刻の決まっていない願いがあります」')
 if(new Set(K.map(k=>place[k])).size>4)return talk('私','「六つとも別の場所だと、空き地が足りない。……本当に、六つの場所の話だろうか」')
 const w=K.filter(k=>place[k]!==negai[k].place||time[k]!==negai[k].time)
 if(w.length)return w.some(k=>place[k]!==negai[k].place)?talk('みお','「場所がちがう願いが、まだあるみたい」'):talk('小野寺','「場所は、よさそうです。……時刻は、どうでしょう」')
 const n=K.find(k=>!covers(negai[k].need,why[k]))
 return n?talk('小野寺','「『'+negai[n].t+'』。どうして分かったのか、決め手になる資料を見せてください」'+(negai[n].need.length>1&&why[n]?.length?'\n「場所の分かる資料と、時刻の分かる資料を」':'')):null
}

// 二　四軒の置き場所。甲は北西、乙は北東、丙は南西、丁は南東
export const PLOTS={ko:'甲',otsu:'乙',hei:'丙',tei:'丁'}
export const SHOPS={shoku:'食堂',uoya:'魚屋',onkyo:'音響堂',toko:'床屋'}
export const kanau=p=>{
 const at=k=>Object.keys(PLOTS).find(x=>p[x]===k),mukai={ko:'hei',hei:'ko',otsu:'tei',tei:'otsu'}
 return {shoku:['ko','hei'].includes(at('shoku')),uoya:['ko','otsu'].includes(at('uoya')),onkyo:['hei','tei'].includes(at('onkyo')),toko:!!at('toko')&&mukai[at('toko')]===at('uoya')}
}
export function judge2({oki={},why={}}){
 if(Object.keys(PLOTS).some(k=>!oki[k]))return talk('みお','「まだ、空いている土地があります」')
 const n=Object.values(kanau(oki)).filter(x=>!x).length
 if(n)return talk('みお','「この町だと、'+(n>1?'こまる人が、何人もいます':'まだ一人、こまる人がいます')+'」')
 if(!covers([['sanmai']],why.toko))return talk('小野寺','「床屋さんの願いは、聞き取り帳にありません。どうして、その場所だと？」')
 return null
}

// 三　図面の時刻と、足りない道
export const JI={asa:['朝','六時',6],hiru:['お昼','十二時',12],yu:['夕方','五時',17]}
export const nodes={niwa:'空き地',ko:'甲',otsu:'乙',hei:'丙',tei:'丁',nik:'甲の裏',ni:'荷の口',toori_k:'通りの西',toori_o:'通りの東',michi_h:'家への小道',michi_t:'小道の東',higashi_k:'北の角',higashi:'東の角',higashi_m:'南の角'}
export const edges='nik-ko ko-toori_k ni-otsu otsu-toori_o toori_k-hei hei-michi_h toori_o-tei tei-michi_t niwa-toori_k niwa-hei niwa-ko nik-ni ni-higashi_k higashi_k-higashi higashi-higashi_m higashi_m-michi_t michi_t-michi_h toori_k-toori_o toori_o-higashi'.split(' ')
export const near=(a,b)=>edges.includes(a+'-'+b)||edges.includes(b+'-'+a)
const same=(p=[],q)=>p.join()===q.join()||[...p].reverse().join()===q.join()
export const truth3={asa:['ni','otsu','toori_o'],yu:['niwa','hei','michi_h']}
export function judge3({zu,michi={}}){
 if(!zu)return talk('小野寺','「図面は、何時の町でしょう。時計を回して、合う時刻を決めてください」')
 if(zu!=='hiru')return talk('みお','「図面の空き地には、四角が八つ。その時刻の空き地に、八つ、ありますか」')
 if(michi.hiru?.length>1)return talk('私','「お昼に歩く道は、もう図面に描いてある。足りないのは、別の時刻の道だ」')
 const a=(michi.asa||[]).length>1,y=(michi.yu||[]).length>1
 if(!a&&!y)return talk('小野寺','「では、お昼のほかの時刻に、通れる道を。……六つの願いを、もう一度」')
 if(a&&!same(michi.asa,truth3.asa))return talk('みお','「朝の道は、荷を運ぶ人の道ですよね。どこから入って、どこへ出るんだろう」')
 if(y&&!same(michi.yu,truth3.yu))return talk('みお','「夕方の道は、子どもの帰り道。空き地で遊んで、ぬれずに、家のほうへ」')
 return a&&y?null:talk('私','「一本、描けた。……でも、時計には、もう一つ時刻がある」')
}

// 章の終わりの穴埋め
export const ana={
title:'徳蔵さんは、なぜ川へ？',lead:'空らんを押して、言葉を選ぶ。',head:'「道が足りない」について',
text:['図面に描いてあったのは、{ji}の町。','六つの願いのうち四つは、{basho}だった。','徳蔵さんが、歩いて確かめに行ったのは、{michi}の道。','川へ行ったのは、{wake}ためだった。'],
bank:{
ji:['お昼','朝','夕方','夜'],
basho:['食堂の庭','校庭','神社','魚屋の裏','町民集会所'],
michi:['朝の、魚屋の中','夕方の、音響堂の中','朝の、橋の上','お昼の、食堂の前','夜の、川べり'],
wake:['図面に描く','源一さんに会う','魚を買う','町を出る','同意を取り消す']},
tips:{
ji:[['みお','「空き地に、八つのテーブル。いつの町でしたっけ」'],['私','「お昼だ」']],
basho:[['みお','「箱をほして、ごはんを食べて、なわを結んで、しろが来る所」'],['私','「食堂の庭だ」']],
michi:[['小野寺','「二月三日の朝、六時十二分。徳蔵さんは、どこを通りましたか」'],['私','「五章で線を引いた、あの道。朝の、魚屋の中だ」']],
wake:[['みお','「手帳に『道が足りない』って書いて、次の朝、その道を歩いたんですよね」'],['私','「足りない道を、図面に描くためだ」']]}
}

export const tips={
hako:[['みお','「箱を、洗って、ほす。水がいりますよね」'],['小野寺','「食堂の清水さんの引き出しを、もう一度、見てください。紙が増えています」'],['私','「庭の水道を、朝は魚屋さんが使っていた。食堂の庭の、朝だ」']],
taberu:[['みお','「外で食べるの、私、大好きでした」'],['小野寺','「一章で、みおさんが話してくれました」'],['私','「お昼の、食堂の庭。みおさんの話に出てくる」']],
ni:[['小野寺','「川の荷を、表へ。五章で、徳蔵さんが通った道です」'],['みお','「お店の表も裏も、戸を開けてた時間がありましたよね」'],['私','「朝の、魚屋の中。魚屋の張り紙で分かる」']],
nawa:[['みお','「なわの端、いつも低い柵に結んでました」'],['小野寺','「お客さんが立つのを、待っていたのですね」'],['私','「夕方の、食堂の庭。みおさんの話だ」']],
nure:[['みお','「雨の日でも、ぬれない近道があったんです」'],['小野寺','「『店の裏は、いつも開けてあります』。だれの店でしたか。それと、みおさんの帰り道を、録った人がいました」'],['私','「夕方の、音響堂の中。年始のはがきと、録音機の貸し出し帳だ」']],
shiro:[['みお','「しろは、ねこの名前です」'],['小野寺','「二章の、張り紙を」'],['私','「夕方の、食堂の庭。ねこの張り紙に書いてある」']],
oki:[['みお','「荷の口は北。空き地は西。家への小道は南。だれが、どこを使うんだろう」'],['小野寺','「食堂は空き地のとなり。魚屋は荷の口のそば。音響堂は、家への小道のそば。……床屋さんは、鏡に、何を映したいでしょう」'],['私','「床屋は、魚屋の真向かい。床屋の写真に付いた書きつけが、決め手だ」']],
zu:[['みお','「図面の空き地に、四角が八つ描いてあります」'],['小野寺','「『図面を重ねる』を押して、時計を回してみてください」'],['私','「八つのテーブルが出ているのは、お昼だ」']],
michi:[['みお','「朝と夕方に、点を順に押して、線を引くんですね」'],['小野寺','「朝は、荷の口から、通りまで。夕方は、空き地から、家への小道まで。どちらも、店の中を通ります」'],['私','「朝は、荷の口、乙、通りの東。夕方は、空き地、丙、家への小道」']]
}
export function stuck(st,n){
 if(n===1)return Object.keys(negai).find(k=>st.place[k]!==negai[k].place||st.time[k]!==negai[k].time||!covers(negai[k].need,st.why[k]))||'hako'
 return n===2?'oki':st.zu!=='hiru'?'zu':'michi'
}
