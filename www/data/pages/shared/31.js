

L8("Spor salonu","Gym");L8("Butik otel","Boutique hotel");
const PRC=[L8("Düşük fiyat","Low price"),L8("Normal fiyat","Normal price"),L8("Premium fiyat","Premium price")];
const WG=[L8("Düşük maaş","Low wages"),L8("Normal maaş","Normal wages"),L8("Yüksek maaş","High wages")];
const ecoTxt=()=>{const e=S.eco||1;return e>=1.12?L8("Canlı","Booming"):e>=.92?L8("Dengeli","Stable"):e>=.75?L8("Durgun","Sluggish"):L8("Kriz","Recession")};
const riskTxt=v=>v<.45?L8("Düşük","Low"):v<.7?L8("Orta","Medium"):L8("Yüksek","High");
const btOf=b=>BT[b.k]||BT.find(t=>t[0]===b.n)||BT[0];
const bizVal=b=>{const h=(b.hist||[]).slice(-3),avg=h.length?h.reduce((t,x)=>t+x.net,0)/h.length:0;
  return Math.max(Math.round(b.inv*.35),Math.round(b.inv*(.55+Math.min(b.yrs,10)*.035)+Math.min(b.inv*.25,Math.max(0,avg)*2)))+(b.partnership?.reserve||0)};
const bizSeries=h=>[{n:L8("Gelir","Revenue"),c:"#4ade80",v:h.map(x=>x.rev)},{n:L8("Gider","Expenses"),c:"#f87171",v:h.map(x=>x.exp)},{n:L8("Net","Net"),c:"#c4b5fd",area:1,v:h.map(x=>x.net)}];
bizYear=function(b){
  if(b.lastSettlementAge===S.age)return;
  b.lastSettlementAge=S.age;
  directorYear(b);
  b.yrs++;b.emp=b.emp||0;b.rep=b.rep==null?50:b.rep;b.hist=b.hist||[];b.total=b.total||0;b.br=b.br||1;
  b.price=b.price==null?1:b.price;b.wage=b.wage==null?1:b.wage;b.mor=b.mor==null?60:b.mor;b.loan=b.loan||0;b.share=b.share||0;
  const bt=btOf(b),md=b.mod||{rev:0,exp:0};b.mod=null;
  const eco=Math.pow(S.eco||1,bt[4]),pricing=businessFactor(b,"price"),revF=pricing*(1-(pricing-1)*(b.rep>=60?.55:1.45)),cg=.4/pricing,wg=businessFactor(b,"wage");
  const demandRoll=Math.random(),demand=demandRoll<.12?.48:demandRoll<.35?.76:demandRoll<.88?1.02:1.23;
  if(demandRoll<.12)line(L8("Talep sert düştü, satışlar yavaşladı.","Demand dropped sharply and sales slowed."),"bad");
  const baseCapital=Math.min(b.inv,bt[1]*wm());
  const operatingCapital=baseCapital+Math.max(0,b.inv-baseCapital)*.46;
  let rev=Math.round(operatingCapital*b.r*demand*(.82+Math.random()*.36)*(1+.12*b.emp)*(1+.32*(b.br-1))*(.6+b.rep/125)*(.8+b.mor/250)*eco*revF*(1+S.z/400)*(b.ad?1.25:1)*(1+Math.max(-.4,Math.min(.4,md.rev||0))));
  const staffPayroll=Math.round(b.emp*(354000*wm())*wg);
  rev+=Math.round(b.emp*(354000*wm())*1.40*demand*eco);
  const cogs=Math.round(rev*cg*(1+(md.exp||0))),fixed=Math.round(b.inv*(.105+.065*(b.br-1))),pay=staffPayroll,
    adc=b.ad?Math.round(b.inv*.03):0,ins=b.ins?Math.round(b.inv*.015):0,intr=Math.round(b.loan*countryEconomy(S.home||"Türkiye").loanRate);
  let extra=0;const r=Math.random();
  if(r<.07){extra=Math.round(b.inv*.05);line(L8("Vergi denetiminde ceza yedin. (-","You were fined in a tax audit. (-")+TL(extra)+")","bad")}
  else if(r<.12){extra=Math.round(b.inv*.06*(b.ins?.2:1));line((b.ins?L8("İşyerinde hasar oldu, sigorta büyük kısmını karşıladı. (-","There was damage; insurance covered most of it. (-"):L8("İşyerinde hasar oldu, tamirat gerekti. (-","There was damage and repairs were needed. (-"))+TL(extra)+")",b.ins?"":"bad")}
  else if(r<.2){const g=Math.round(rev*.15);rev+=g;line(L8("Büyük bir sipariş aldın! (+","You landed a big order! (+")+TL(g)+")","gold")}
  let disruption=demandRoll<.12?Math.round(b.inv*.035):0;
  const setback=Math.random();
  if(setback<.17){
    const loss=Math.round(b.inv*(setback<.06?.065:.025));
    disruption+=loss;
    line((setback<.06?"Ekipman arızası üretimi durdurdu.":"Tedarik gecikmesi ek masraf çıkardı.")+" (-"+TL(loss)+")","bad");
  }
  const exp0=cogs+fixed+pay+adc+ins+intr+extra+disruption,gross=rev-exp0,tax=gross>0?Math.round(gross*.15):0,exp=exp0+tax,net=gross-tax,sh=settlePartnershipNet(b,net),pn=net-sh;
  S.p+=pn;b.last=pn;b.total+=pn;b.ad=0;
  b.hist.push({y:S.age,rev,exp,net:pn,tax,sh,intr});if(b.hist.length>30)b.hist.shift();
  line(b.n+L8(" işletmesi bu yıl "," business this year: ")+(pn>=0?"+":"")+TL(pn)+(pn>=0?L8(" kâr"," profit"):L8(" zarar"," loss"))+L8(" (gelir "," (revenue ")+TL(rev)+L8(", gider ",", expenses ")+TL(exp)+")",pn>=0?"gold":"bad");
  if(sh>0)line(L8("Ortağın payı: -","Partner's share: -")+TL(sh));
  const rp0=Math.min(b.loan,Math.round(b.loan*.1));
  if(b.loan>0){if(rp0>0){b.loan-=rp0;S.p-=rp0}line(L8("Kredi taksiti: -","Loan instalment: -")+TL(rp0)+L8(" · faiz: "," · interest: ")+TL(intr))}
  b.mor=cl(b.mor+((wg<1?60+(wg-1)*160:60+(wg-1)*93)-b.mor)*.35+rnd(-4,4));
  if(b.mor<25&&b.emp>0&&Math.random()<.5){b.emp--;line(L8("Düşük moral yüzünden bir çalışanın istifa etti.","Low morale made an employee quit."),"bad")}
  b.rep=cl(b.rep+(pn>=0?rnd(0,3):-rnd(2,6))+(b.mor>=75?1:0)+(pricing>1.15&&b.rep<60?-2:0));
  b.neg=pn<0?(b.neg||0)+1:0;
  if(b.neg>=4&&S.p<0){S.biz=null;apply({m:-8});line(L8("İşletmen üst üste zarar edip iflas etti. (","Your business lost money repeatedly and went bankrupt. (")+fxTxt({m:-8})+")","bad");
    if(b.loan>0){const lost=Math.round(b.loan*.5);S.p-=lost;line(L8("Banka kredi borcunun bir kısmını senden tahsil etti. (-","The bank collected part of the loan from you. (-")+TL(lost)+")","bad")}return}
  if(S.biz&&!$("modal").classList.contains("on")&&Math.random()<.4)bizEvent();
};
