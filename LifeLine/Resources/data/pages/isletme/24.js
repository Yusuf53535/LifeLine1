function bizMenu(){
  const T=LX("Kendi İşin","Your Business"),b=S.biz;
  if(S.age<18||S.uni)return modal(T,LX("İş kurmak için 18 yaşında olmalı ve öğrenci olmamalısın.","You must be 18 and not a student to start a business."),OK);
  if(!b)return modal(T,LX("Ne tür bir iş kuracaksın? Sermaye yükseldikçe getiri büyür ama risk de artar.","What kind of business will you start? More capital means bigger returns, but also more risk."),BIZ.map(([n,c,r])=>({t:n,sub:LX("Sermaye: ","Capital: ")+TL(c*wm()),f:()=>{if(!canStartCareer())return;const cc=Math.round(c*wm());if(S.p<cc){line(LX("Yeterli sermayen yok.","You don't have enough capital."),"bad");return}S.p-=cc;S.biz={n,inv:cc,r,yrs:0,neg:0};H().biz.push(n);apply({m:6});line(n+LX(" işletmesi kurdun! (-"," business founded! (-")+TL(cc)+")","gold");render()}})).concat(OK));
  const v=Math.round(b.inv*(.6+Math.min(b.yrs,10)*.05)),ci=Math.round(b.inv*.3);
  modal(b.n,LX("Sermaye: ","Capital: ")+TL(b.inv)+"\n"+LX("Faaliyet yılı: ","Years running: ")+b.yrs,[
    {t:LX("Yatırım yap","Invest more"),sub:TL(ci),f:()=>{if(S.p<ci){line(LX("Yeterli paran yok.","Not enough money."),"bad");return}S.p-=ci;b.inv+=ci;line(b.n+LX(" işletmene yatırım yaptın. (-"," – you invested in your business. (-")+TL(ci)+")","good");render()}},
    {t:LX("İşletmeyi sat","Sell the business"),sub:TL(v),f:()=>{S.p+=v;S.biz=null;line(LX("İşletmeni sattın. (+","You sold your business. (+")+TL(v)+")","gold");render()}},
    {t:LX("İşletmeyi kapat","Close the business"),f:()=>{S.biz=null;apply({m:-4});line(LX("İşletmeni kapattın.","You closed your business.")+" ("+fxTxt({m:-4})+")","bad");render()}},...OK]);
}
