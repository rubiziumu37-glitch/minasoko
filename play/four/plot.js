// 第四章の台詞。still は画面の中央に出す物。tape はその場面で流す録音。
export const scenes=[
 {art:15,name:'私',line:'館長に頼まれた、写真の説明。\nまだ、二行うまらない。',still:'memo2'},
 {art:15,name:'私',line:'千景さんの声を流したのは、だれか。\nなぜ、流したのか。',still:'photo'},
 {art:16,name:'みお',line:'「私も、それが知りたいです。母は隣にいたのに、だれが、母の声を流してくれたのか」'},
 {art:13,name:'小野寺',line:'「放送の機械を動かせたのは、町で三人だけでした。千景さんと、音響堂の店主の源一さん。それに、店の見習いです」'},
 {art:9,name:'みお',line:'「……音響堂は、ちがうと思います。四月から、母と口をきいていなかったから」'},
 {art:11,name:'みお',line:'「源一さんが、母をどなったんです。『あんたの声が、うそをついた』って。私、あの店の前を通れなくなって」'},
 {art:15,name:'私',line:'同じ年に、三つのことが起きていた。',still:'tsuki'},
 {art:15,name:'私',line:'「けんかをしていた人が、どうして声を流したのか。けんかのもとから、たどってみませんか」',still:'tsuki4'},
 {art:15,name:'みお',line:'「四月のことなら、この展示の札に書いてあります。……母が、うそを放送したって」',still:'fuda',act:'放送を聞く'},
 {art:6,name:'千景の声',line:'……',tape:true},
 {art:11,name:'みお',line:'「母の声です。でも、源一さんは同意していない。……母は、うそをつくような人じゃありません」'},
 {art:12,name:'小野寺',line:'「その札が、まちがっていると思うなら。……直してください。残っている物で」',act:'調べる'},
 {desk:1},
 {art:15,name:'みお',line:'「たった十五秒の放送の間に、母が、町を三か所歩いてる」',still:'map3'},
 {art:15,name:'私',line:'「一度に話した声じゃない。別の日の、別の場所の声を、だれかがつないだんです」',still:'kire'},
 {art:11,name:'みお',line:'「製材所は、一月で終わった。この年の豆まきは、中止。……じゃあ二つ目は、前の年より古い声ですね」'},
 {art:9,name:'みお',line:'「三つ目は、徳蔵おじさんの咳。四月には、もういないのに」'},
 {art:12,name:'小野寺',line:'「……音響堂に残っていた、四月十二日の作業票です。それと、放送の切りかえ簿」'},
 {art:15,name:'みお',line:'「丸に、と……。徳蔵おじさんの、と？」',still:'sagyo',act:'札を直す'},
 {desk:2},
 {art:15,name:'私',line:'千景さんがしたのは、四分で止めたことだけだった。',still:'fixed'},
 {art:13,name:'小野寺',line:'「……はい。つないだのは、私です。あの店の、見習いでした」'},
 {art:13,name:'小野寺',line:'「声だけで、人を決めつけないでほしい。会合で、そう見せるつもりでした。それが、本物として町に流れてしまった」'},
 {art:12,name:'小野寺',line:'「千景さんは、だれがつくったか、一度も言いませんでした。私はそれに甘えて、あの札を書いたんです」'},
 {art:9,name:'みお',line:'「母は、知っていたんですね。……知っていて、どなられたんだ」'},
 {art:15,name:'私',line:'三つの切れはしを、もとのお知らせに戻してみる。',still:'moto'},
 {art:17,name:'みお',line:'「うその中身は、全部、ほんとうのお知らせだったんだ」'},
 {art:11,name:'みお',line:'「八月の放送も、小野寺さんが？」'},
 {art:13,name:'小野寺',line:'「いいえ。あの日、機械の前にいたのは、私ではありません」'},
 {art:15,name:'私',line:'三人のうち、二人が消えた。\n残るのは、源一さんだけだ。',still:'memo4'},
 {art:13,name:'小野寺',line:'「源一さんには、もう一つ、言われていたことがあります。徳蔵さんが亡くなった朝、川へ追いかけて行った、と」'},
 {end:true}
]
export const DESK=[1,2].map(n=>scenes.findIndex(s=>s.desk===n))

// 四月の放送。秒は design/april.py と同じ。cells は切れる所までの一かたまり。
export const LONG=14,KNIFE=[0,1.72,4.4,5.5,8.4,9.66,10.5,LONG]
export const cells=['黒澤','音響堂の','黒澤','源一さんが','移転に','同意','されました']
export const koe=[[1,3.2,'「黒澤音響堂の、」'],[4.9,7,'「黒澤源一さんが、」'],[8.9,11.4,'「移転に同意されました」']]
export const oku=[[0,2.3,'縄が地面を打つ音'],[2.3,4.4,'縄の音。遠くに、豆腐屋のラッパ'],[4.4,6.5,'豆をまく音'],[6.5,8.4,'すぐ近くで、のこぎりを引く音'],[11.4,13.6,'咳。短く、短く、長く']]

// 町の模型の場所。[名前, 押せるか]。位置は mokei.js（design/mokei.py が書き出す）。
export const places={
 koutei:['小学校の校庭',1],jinja:['神社',1],seizai:['製材所',1],shoku:['食堂',1],niwa:['食堂の庭',1],uoya:['魚屋'],kashi:['菓子店'],
 toko:['床屋'],shukai:['町民集会所',1],onkyo:['音響堂',1],ido:['井戸',1],ie:['早瀬家']
}
// 調査の箱。[名前, 章, いつから]
export const box={
 fuda:['展示の札',4],chizu:['町の模型',4],gakkyu:['学級だより',4],sagyo:['音響堂の作業票',4,2],kirikae:['放送の切りかえ簿',4,2],hagaki:['年始のはがき',4,2],
 annai:['展示会の案内',1],shashin:['写真と裏書',1],niwa:['みおさんの話',1],
 gogai:['夏祭り中止の号外',2],nittei:['取りこわし日程',2],kairan:['夏祭りの回覧',2],neko:['ねこの張り紙',2],hikae:['引き取りの控え',2],suido:['水道と電気の紙',2],log:['集会所の利用簿',2],nifuda:['棚の荷札',2],news:['二月七日の新聞',2],
 tape3:['二月三日のテープ',3],tofu:['豆腐屋のちらし',3],shokudo:['食堂の貼り紙',3],gakko:['学校だより',3],seizai:['製材所のあいさつ状',3],setsu:['節分のお知らせ',3]
}
// 切れはしの正解。need は、それぞれの組から一枚ずつ。
export const truth={
 '0-2':{place:'niwa',need:[['niwa'],['tofu']]},
 '2-4':{place:'jinja',need:[['setsu'],['chizu']]},
 '4-7':{place:'shoku',need:[['tape3'],['shokudo','news']]}
}
export const split=cuts=>{const c=[0,...[...cuts].sort((a,b)=>a-b),cells.length];return c.slice(1).map((b,i)=>c[i]+'-'+b)}
export const said=k=>{const [a,b]=k.split('-').map(Number);return cells.slice(a,b).join('')}
const covers=(need,got)=>got.length<=2&&need.every(g=>g.some(x=>got.includes(x)))
const wrongPlace={
 '0-2':{koutei:['みお','「校庭の大なわは、お昼休みだけでした。奥で鳴ってるラッパ、いつの音でしたっけ」']},
 '2-4':{koutei:['私','「校庭でも豆まきはある。でも、のこぎりの音が、こんなに近くに聞こえるかな」'],seizai:['小野寺','「のこぎりは、すぐ近くに聞こえます。でも、豆まきは製材所の中でしょうか」']},
 '4-7':{shukai:['私','「咳だけでは、どこか分からない。この咳、前にも聞いた気がする」']}
}
export function judge1({cuts,place,why}){
 const keys=split(cuts)
 if(!cuts.length)return place['0-7']?['みお','「ここに、ずっといたのかな。……はじめと終わりで、奥の音がちがう気がするんです」']:['小野寺','「まずは、千景さんがいたと思う所を、町の模型で選んでみてください」']
 const missing=[2,4].filter(c=>!cuts.includes(c)),extra=cuts.filter(c=>c!==2&&c!==4)
 if(missing.length&&missing.length<2&&!extra.length)return ['みお','「ここで、音が変わりますね。……でも、まだもう一か所、変わる所がある気がします」']
 if(missing.length)return ['私','「切る所がちがう。奥の音が、ぷつりと切れるのはどこだろう」']
 if(extra.length)return ['みお','「切りすぎたかも。同じ音が、つながっている所があります」']
 for(const k of keys)if(!place[k])return ['小野寺','「『'+said(k)+'』は、どこで録った声でしょう」']
 for(const k of keys)if(place[k]!==truth[k].place)return wrongPlace[k][place[k]]||['みお','「『'+said(k)+'』のところ……。そこで、この音がするかな」']
 for(const k of keys)if(!covers(truth[k].need,why[k]||[]))return ['小野寺','「『'+said(k)+'』の場所は、私もそう思います。でも、どうして分かったのか。決め手になる資料を、二つ見せてください」']
 return null
}

// 札の空らん
export const people={chikage:'早瀬千景',mio:'早瀬みお',tokuzo:'清水徳蔵',fumie:'清水文江',gen:'黒澤源一',sumie:'黒澤澄江',tofu:'豆腐屋さん',kan:'館長の小野寺さん'}
export const roles={tsukuru:'つないで、つくった人',nagasu:'町に流した人',tomeru:'四分後に止めた人'}
export const truth2={tsukuru:{who:'kan',need:[['hagaki'],['annai']]},nagasu:{who:'sumie',need:[['kirikae'],['hagaki']]},tomeru:{who:'chikage',need:[['kirikae']]}}
export function judge2({who,proof}){
 for(const r in roles)if(!who[r])return ['みお','「『'+roles[r]+'』が、まだ空いてます」']
 const w=who.tsukuru
 if(w==='tokuzo')return ['小野寺','「四月十二日の作業票です。……その日、徳蔵さんは、町にいましたか」']
 if(w==='tofu')return ['みお','「四月十二日は、火曜日ですよね。豆腐屋さん、来る日だったかな」']
 if(w!=='kan')return ['私','「作業票の印は、丸に『と』。名前に『と』の付く人は……」']
 if(who.nagasu!=='sumie'||who.tomeru!=='chikage')return ['私','「切りかえ簿には、印が二つある。入れた人と、切った人は、ちがう人だ」']
 for(const r in roles)if(!covers(truth2[r].need,proof[r]||[]))return r==='tsukuru'?['小野寺','「……どうして、私だと？　作業票のほかに、決め手になる資料を、二つ見せてください」']:['みお','「『'+roles[r]+'』が、どうして分かるのか。資料でも見せてください」']
 return null
}

// ヒント。いま止まっている所に合わせて、三段階ずつ。
export const tips={
 cut:[['みお','「つまみを右へ回して、最初から最後まで聞いてみませんか。奥の音、ずっと同じかな」'],['小野寺','「音が急に変わる所があれば、そこで切ってみてください。はさみの印を押すと、切れます」'],['私','「『音響堂の』の後と、『源一さんが』の後。この二か所で、奥の音がぷつりと切れている」']],
 '0-2':[['みお','「縄跳びの音だ。私、どこで跳んでたか、話しましたよね」'],['小野寺','「縄跳びをする所は、町に二つありました。奥のラッパは、いつ鳴る音でしょう」'],['私','「ラッパは夕方。夕方の縄跳びは、食堂の庭。みおさんの話と、豆腐屋のちらしで分かる」']],
 '2-4':[['みお','「豆まきの音だ。豆まきの紙、ありましたよね」'],['小野寺','「豆まきをする所も、二つあります。のこぎりの音は、何の音でしょう。町の模型を見てください」'],['私','「製材所の隣は、神社。節分のお知らせと、町の模型で分かる」']],
 '4-7':[['みお','「この咳……。短く、短く、長く」'],['小野寺','「同じ咳が入ったテープが、箱にあります。そのテープには、ほかに何の音が入っていましたか」'],['私','「二月三日のテープには、鉢を重ねる音。鉢のある店は、徳蔵さんの食堂だ。テープと、食堂の貼り紙で分かる」']],
 tsukuru:[['みお','「『と』の付く人……。徳蔵おじさんのほかにも、いるのかな」'],['小野寺','「四月十二日の火曜日に、町にいられた人を考えてください。同じ印は、八月の利用簿にもあります」'],['私','「年始のはがきに、見習いの名字がある。同じ名字の人の、下の名前は……展示会の案内に書いてある」']],
 other:[['みお','「切りかえ簿の印、『す』と『ち』ですね」'],['小野寺','「年始のはがきに、音響堂の人の名前があります」'],['私','「『す』は、源一さんの妻の澄江さん。『ち』は、千景さん。切りかえ簿と、はがきを見せよう」']]
}
export function stuck(st,n){
 if(n===1){
  if([...st.cuts].sort().join()!=='2,4')return 'cut'
  return split(st.cuts).find(k=>st.place[k]!==truth[k].place||!covers(truth[k].need,st.why[k]||[]))||'4-7'
 }
 return st.who.tsukuru!=='kan'||!covers(truth2.tsukuru.need,st.proof.tsukuru||[])?'tsukuru':'other'
}
