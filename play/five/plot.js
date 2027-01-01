// 第五章の台詞。still は画面の中央に出す物。
export const scenes=[
{art:15,name:'私',line:'千景さんの声を流したのは、源一さん。\n残る空らんは、「なぜなら」。',still:'memo'},
{art:9,name:'みお',line:'「源一さんが、どうして母の声を。……徳蔵おじさんを、川へ追いかけた人が」'},
{art:15,name:'小野寺',line:'「その噂のもとは、これです。床屋の湯浅さんが、あの朝、店で撮った三枚」',still:'sanmai'},
{art:12,name:'小野寺',line:'「前の晩、二人は食堂でどなり合っていました。移転のことで」'},
{art:15,name:'みお',line:'「橋のほうへ、徳蔵おじさんが歩いて。その後を、源一さんが走ってる」',still:'futari'},
{art:16,name:'みお',line:'「……でも、この写真、何か変じゃないですか」'},
{art:13,name:'小野寺',line:'「湯浅さんの書きつけも、箱に入れました。ネガもあります。裏返して、焼き直せますよ」'},
{art:15,name:'私',line:'「本当に追いかけたのか。それが分からないと、この人の名前は書けない」',act:'調べる'},
{desk:1},
{art:15,name:'私',line:'三枚の向きが、決まった。',still:'narabi'},
{art:16,name:'みお',line:'「でも、どうして二枚だけ、反対だったんだろう。……まだ、分からないですね」'},
{art:15,name:'みお',line:'「徳蔵おじさんは、六時十二分に魚屋さんの前。十六分には、川の下の段。……どこを通ったの？」',still:'kansoku',act:'調べる'},
{desk:2},
{art:15,name:'みお',line:'「お店の中を、通ったんだ」',still:'michi'},
{art:15,name:'私',line:'「地図にはない道だ。火曜と木曜の朝、二時間だけ通れる」',still:'mise'},
{art:9,name:'みお',line:'「……徳蔵おじさん、思いつめて川へ行ったんだって言う人も、いたんです」'},
{art:12,name:'小野寺',line:'「あの日、徳蔵さんを待っていた人がいます。書庫に、残っているはずです」',act:'調べる'},
{desk:3},
{art:15,name:'みお',line:'「髪を切って、おにになって。そのあと、お知らせを聞いて……」',still:'ichinichi'},
{art:15,name:'小野寺',line:'「これは、私が書いた聞き書きです。噂のまま、残してしまった。……直してもらえますか」',still:'uwasa',act:'書き直す'},
{desk:4},
{art:15,name:'みお',line:'「お客さんの髪を切りながら、三十年。湯浅さんの『いつもの景色』は、鏡の中の町だったんだ」',still:'sanmai5'},
{art:12,name:'小野寺',line:'「湯浅さんは、二月のうちに町を出ました。鏡だと言える人が、いなくなったんです」'},
{art:11,name:'みお',line:'「源一さん、追いかけてなんか、いなかった」'},
{art:15,name:'私',line:'「でも、音響堂から役場へ行くのに、食堂の前は通りませんよね」',still:'hashiru'},
{art:12,name:'小野寺',line:'「あやまりに行ったんです。明かりはついていたのに、戸をたたけなかった、と」'},
{art:9,name:'みお',line:'「どうして、みんなに、そう言わなかったの」'},
{art:13,name:'小野寺',line:'「『おれが戸をたたいていたら、あいつは川へ行かなかった』。それきり、何も言いませんでした」'},
{art:11,name:'みお',line:'「私、三十二年、源一さんにあいさつもしなかった。……噂を、信じてたから」'},
{art:17,name:'私',line:'写真は、うそをついていなかった。\n見た人も、うそをついていなかった。'},
{art:13,name:'小野寺',line:'「徳蔵さんの手帳です。最後のページに、一行だけ」'},
{art:15,name:'みお',line:'「道が、足りない……？」',still:'techo'},
{art:15,name:'私',line:'地図にない道を歩いた人が、\n「道が足りない」と書いていた。',still:'techo'},
{end:true}
]
export const DESK=[1,2,3,4].map(n=>scenes.findIndex(s=>s.desk===n))

// 章の終わりの穴埋め
export const ana={
title:'噂を、書き直す',lead:'空らんを押して、言葉を選ぶ。',head:'町の聞き書き　　二月三日の朝のこと',
text:['湯浅さんが店の中で撮った二枚は、{kagami}だった。','先に通ったのは、{saki}。走っていたのは、{wake}ため。','徳蔵さんは、{michi4}を通って、川の下の段へ出た。','その日、徳蔵さんは、{kaeru}つもりだった。'],
bank:{
kagami:['鏡に映った町','窓ごしに見た町','前の日の朝の町','川の向こうから見た町','古い写真の写し'],
saki:['源一さん','徳蔵さん','三好さん','湯浅さん','千景さん'],
wake:['六時の放送に間に合う','徳蔵さんを追いかける','氷を受け取る','柵を閉める','会合に出る'],
michi4:['魚屋の中','食堂の中','菓子店の中','橋の上','東の坂'],
kaeru:['帰ってくる','町を出る','だれにも会わない','同意を取り消す','放送を止める']},
tips:{
kagami:[['みお','「湯浅さんの書きつけ、もう一度読みませんか。通りに背を向けて、三十年って」'],['小野寺','「お客さんの後ろに立つと、通りは背中のほうです。では、目の前には、何がありますか」'],['私','「左右が反対に見える物。床屋の正面にある、鏡だ」']],
saki:[['みお','「向きを直した写真の、時刻をくらべてみませんか」'],['私','「五時五十一分が、源一さん。六時十二分が、徳蔵さんだ」']],
wake:[['小野寺','「切りかえ簿の、二月三日のページです。六時ちょうどに、だれの印がありますか」'],['私','「六時に放送の線を入れたのは、源一さん。それに間に合うように、走っていたんだ」']],
michi4:[['みお','「地図に、線を引いた道です」'],['私','「表も裏も開いている、木曜の朝の魚屋だ」']],
kaeru:[['小野寺','「七時、四時、五時。その日の約束を、思い出してください」'],['私','「約束は、全部、川の後にある。帰ってくるつもりだったんだ」']]}
}

// 三枚の写真。t はそのまま見た時、u は裏返した時の時刻。正しいのは right のほう。分は五時からの分。
export const shots={
a:{name:'歩く徳蔵さん',t:['五時四十八分',48],u:['六時十二分',72],right:true,need:['kansoku'],pin:'徳',alt:['徳蔵さんが左へ歩いていく。左の肩につぎ当て','徳蔵さんが右へ歩いていく。右の肩につぎ当て']},
b:{name:'走る源一さん',t:['六時九分',69],u:['五時五十一分',51],right:true,need:['kirikae2'],pin:'源',alt:['源一さんが左へ走っていく','源一さんが右へ走っていく']},
c:{name:'魚屋の店先',t:['六時五分',65],u:['五時五十五分',55],right:false,need:['nohin'],pin:'魚',alt:['時計は戸口の右。戸口の奥に、川が見える','時計は戸口の左。戸口の奥に、川が見える']}
}
// 調査の箱に足す紙。[名前, 棚, 引き出し]
export const box5={uwasa:['町の聞き書き',5],sanmai:['床屋の写真',5],
saku:['工事のお知らせ',6,'戸川'],kansoku:['観測所の写真',6,'西野'],nohin:['魚屋の納品控え',6,'三好'],kirikae2:['切りかえ簿　二月',5,'kirikae2']}
export const drawers=['朝倉','小田','黒澤','清水','戸川','西野','早瀬','原','宮下','三好','守田','湯浅']

const talk=(who,t)=>[who,t]
export function judge1({flip={},why={},open=[]}){
 const wrong=Object.keys(shots).filter(k=>!!flip[k]!==shots[k].right),n=Object.keys(shots).filter(k=>flip[k]).length
 if(!n)return talk('みお','「このままなら、噂のとおりです。……でも湯浅さん、通りに背を向けてたんですよね。どうやって、通りを撮ったんだろう」')
 if(n===3)return talk('小野寺','「三枚とも、同じ場所から撮ったのでしょうか。時計のある側を、くらべてみてください」')
 if(wrong.length){
  const k=wrong.find(k=>shots[k].need.some(x=>open.includes(box5[x][2])))
  if(k==='a')return talk('みお','「つぎ当ての肩。観測所の写真と、同じかな」')
  if(k==='b')return talk('私','「六時九分に、源一さんは、どこにいた？　切りかえ簿には、きまりが書いてあった」')
  if(k==='c')return talk('小野寺','「魚屋の控えに、写真を撮った時刻がありました」')
  return talk('私','「ほかの資料と、合わない写真がまだある。一枚ずつ、確かめよう」')
 }
 for(const k in shots)if(!(why[k]||[]).some(x=>shots[k].need.includes(x)))return talk('小野寺','「『'+shots[k].name+'』は、どうして、そちら向きだと分かりますか。決め手になる資料を、一つ見せてください」')
 return null
}

// 道。[名前, 札を出すか]。線は、となり合う所だけ引ける。
export const nodes={mae:'魚屋の前',smae:'食堂の前',nishi:'西の角',hashi:'橋',sura:'食堂の裏',ura:'魚屋の裏',shita:'下の段',kura:'菓子店の裏',kado:'東の坂',higashi:'東の角',kmae:'菓子店の前',shoku:'食堂',uoya:'魚屋',kashi:'菓子店',toko:'床屋',niwa:'食堂の庭'}
export const edges='mae-smae smae-nishi nishi-hashi hashi-sura sura-ura ura-shita shita-kura kura-kado kado-higashi higashi-kmae kmae-mae mae-uoya uoya-ura smae-shoku shoku-sura kmae-kashi kashi-kura mae-toko smae-niwa'.split(' ')
export const fence=['sura-ura','shita-kura']
const has=(list,a,b)=>list.includes(a+'-'+b)||list.includes(b+'-'+a)
export const near=(a,b)=>has(edges,a,b)
export const needM=[['saku'],['sakana','nohin']]
const covers=(need,got)=>need.every(g=>g.some(x=>got.includes(x)))
export function judge2({path=[],proof={},open=[]}){
 if(path.at(-1)!=='shita')return talk('みお','「川の下の段まで、線がつながっていません」')
 if(path.some((n,i)=>i&&has(fence,path[i-1],n)))return open.includes('戸川')?talk('私','「その道の途中には、柵がある。六時から六時半までは、通れない」')
  :talk('小野寺','「ふだんなら、歩ける道です。でも、あの朝の川べりは、どうだったでしょう。魚屋の控えに、何か書いてありませんでしたか」')
 if(!covers(needM,proof.michi||[]))return talk('小野寺','「……そこを、通れたのですか。ほかの道がだめなわけと、そこを通れたわけ。資料を二つ見せてください」')
 return null
}

// 徳蔵さんの一日
export const TIMES={s:'朝の七時',k:'朝の九時',h:'お昼',y:'四時',g:'五時',r:'六時すぎ'}
export const WHATS={kami:'床屋で、髪を切る',oni:'神社で、おにの役',oshirase:'自分の同意のお知らせが、町に流れる',demae:'校庭へ、コロッケの出前',tofu:'豆腐屋さんを待つ',kaigou:'集会所で、会合'}
export const truth3={kami:{t:'s',need:[['yoyaku']]},oni:{t:'y',need:[['oni'],['setsu']]},oshirase:{t:'g',need:[['tape3'],['gakkyu']]}}
export function judge3({time={},what={},proof={}}){
 const R=['x','y','z']
 for(const r of R)if(!time[r]||!what[r])return talk('みお','「まだ、空いている所があります。三つ、予定があったみたい」')
 for(const r of R){
  if(what[r]==='demae')return talk('小野寺','「校庭への出前は、二月二日でした」')
  if(what[r]==='tofu')return talk('みお','「豆腐屋さんが来るのは、水曜と土曜です。三日は、木曜日」')
  if(what[r]==='kaigou')return talk('私','「会合のことは、どの資料にも書いていない」')
 }
 if(new Set(R.map(r=>what[r])).size<3)return talk('みお','「同じ用事が、二つあります」')
 for(const r of R)if(truth3[what[r]].t!==time[r])return talk('私','「『'+WHATS[what[r]]+'』。時刻が、資料と合わない」')
 for(const r of R)if(!covers(truth3[what[r]].need,proof[r]||[]))return talk('小野寺','「『'+WHATS[what[r]]+'』。'+(what[r]==='kami'?'どの資料で分かりますか」':'用事の分かる資料と、時刻の分かる資料を、二つ見せてください」'))
 return null
}

export const tips={
a:[['みお','「徳蔵おじさんのコート、肩につぎ当てがあったんです。右だったかな、左だったかな」'],['小野寺','「同じ朝の徳蔵さんを、別の人も写しています。聞き書きに、名前がありました」'],['私','「西野さんの引き出しに、観測所の写真がある。日付が読めるから、裏返しではない。つぎ当ては右の肩だ」']],
b:[['みお','「源一さん、あの朝、ほかに仕事はなかったのかな」'],['小野寺','「放送の切りかえ簿は、四月のページだけではありません。めくってみてください」'],['私','「六時から六時二十分まで、機械の前をはなれられない。六時九分に、外を走れるはずがない」']],
c:[['みお','「お店の奥に、川が見える。時計は、ほかの写真と反対がわにありますね」'],['小野寺','「三好さんの引き出しに、あの朝の控えが残っています」'],['私','「納品控えに『六時五分。湯浅さんを呼んで、店先を一枚』。外で撮ったこれだけは、そのままの向きだ」']],
michi:[['みお','「橋を回れば、川べりに出られるけど……。何か、落ちてる気がする」'],['小野寺','「魚屋の控えに、役場の人の名前があります。あの朝、川べりで工事がありました」'],['私','「川べりの道は、二か所とも柵の中。でも、魚屋は木曜の朝、表も裏も開いている」']],
yotei:[['みお','「人の名前の引き出しに、徳蔵おじさんを待ってた人の紙が、あるはずですよね」'],['小野寺','「床屋の湯浅さん。節分の世話役の宮下さん。それから、三章のテープの札には、何と書いてありましたか」'],['私','「七時に床屋。四時に神社でおにの役。五時は千景さんの放送で、テープの札は『二月三日　放送用』。学級だよりに、放送の時刻がある」']]
}
export function stuck(st,n){
 if(n===1)return Object.keys(shots).find(k=>!!st.flip[k]!==shots[k].right||!(st.why[k]||[]).some(x=>shots[k].need.includes(x)))||'a'
 return n===2?'michi':'yotei'
}
