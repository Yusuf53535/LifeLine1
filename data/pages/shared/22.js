


ACTS.find(c=>c.t==="Doktor").items.push({t:LX("Hastalık tedavisi","Treat an illness"),a:5,fx:{},special:"dtreat"});
const _da=doAct;doAct=function(it){return it.special==="dtreat"?dTreat():_da(it)};
const _die=die;die=function(c){
  if(S.dis&&S.dis.length&&/^(Sağlığın tükendi|Ani bir sağlık|Yaşlılıktan)/.test(c)){const z=S.dis.filter(x=>!dget(x.id).ac&&!dget(x.id).lasting);if(z.length)c=dget(R(z).id).n+LX(" yüzünden hayatını kaybettin."," took your life.")}
  return _die(c)};
/* --- polis ve mahkeme --- */
const _jt=jailTerm;
jailTerm=function(y,why){
  const h=H(),lc=Math.round(300000*wm());h.crimes++;
  const fin=(yy,msg)=>{if(yy<=0){line(msg||LX("Beraat ettin!","You were acquitted!"),"gold");render();return}h.jailY+=yy;_jt(yy,why);render()};
  const out=(a,b,yy)=>{const r=Math.random();if(r<a)fin(0);else fin(r<b?Math.max(1,Math.round(yy/2)):yy)};
  const pub=()=>out(.05,.25,y);
  modal(LX("Mahkeme","Court"),LX("Polis seni yakaladı ve mahkemeye çıkarıldın. Beklenen ceza: ","The police caught you and you face trial. Expected sentence: ")+y+LX(" yıl."," years."),[
    {t:LX("Avukat tut","Hire a lawyer"),sub:TL(lc)+LX(" · Beraat ya da ceza indirimi"," · Acquittal or reduced sentence"),f:()=>{if(S.p<lc){line(LX("Avukata paran yetmedi, kamu avukatı atandı.","You couldn't afford a lawyer; a public defender was assigned."),"bad");return pub()}S.p-=lc;out(.3,.8,y)}},
    {t:LX("Kamu avukatı","Public defender"),sub:LX("Ücretsiz · düşük şans","Free · low odds"),f:pub},
    {t:LX("Kendini savun","Defend yourself"),sub:LX("Zekana bağlı","Depends on your smarts"),f:()=>out(S.z/500,S.z/250+.2,y)},
    {t:LX("Hâkime rüşvet ver","Bribe the judge"),sub:TL(lc*2)+LX(" · Riskli"," · Risky"),f:()=>{if(S.p<lc*2){line(LX("Rüşvet için yeterli paran yok.","You can't afford the bribe."),"bad");return pub()}S.p-=lc*2;if(Math.random()<.35)fin(0,LX("Rüşvet işe yaradı, dava düştü.","The bribe worked and the case was dropped."));else fin(y+3)}},
    {t:LX("Kaçmayı dene","Try to escape"),sub:LX("Başarısız olursa +3 yıl","+3 years if it fails"),f:()=>{if(Math.random()<.25){apply({m:-6});line(LX("Kaçmayı başardın ama hayat kolay değil.","You escaped, but life is not easy.")+" ("+fxTxt({m:-6})+")","bad");render()}else fin(y+3)}}]);
};
