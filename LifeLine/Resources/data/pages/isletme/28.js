function bizPage(){pgOpen(()=>{
  const b=S.biz,ci=Math.round(b.inv*.3),ce=Math.round(b.inv*.06),v=Math.round(b.inv*(.6+Math.min(b.yrs,10)*.05)),nd=L6("Vazgeç","Cancel");
  const bye=(t,txt,fn)=>()=>modal(t,txt,[{t:t,f:rp(fn)},{t:nd}]);
  return{title:b.n,
   intro:`<div class="row cur"><span class="ic">🏢</span><span class="tx"><b>${esc(b.n)}</b><small>${L6("Sermaye: ","Capital: ")}${TL(b.inv)} · ${L6("Faaliyet yılı: ","Years running: ")}${b.yrs} · ${L6("Çalışan: ","Employees: ")}${b.emp||0}</small>${b.last==null?"":"<small>"+L6("Son yıl: ","Last year: ")+(b.last>=0?"+":"")+TL(b.last)+"</small>"}</span></div>`,
   rows:[
    {ic:"💵",t:L6("Yatırım yap","Invest more"),d:TL(ci),f:rp(()=>{if(S.p<ci){line(L6("Yeterli paran yok.","Not enough money."),"bad");return}S.p-=ci;b.inv+=ci;line(b.n+L6(" işletmene yatırım yaptın. (-"," – you invested in your business. (-")+TL(ci)+")","good");render()})},
    {ic:"👷",t:L6("Eleman al","Hire staff"),d:TL(ce)+L6(" · Getiriyi artırır"," · Boosts returns"),f:rp(()=>{if((b.emp||0)>=10){line(L6("Daha fazla eleman alamazsın.","You can't hire more staff."),"bad");return}if(S.p<ce){line(L6("Yeterli paran yok.","Not enough money."),"bad");return}S.p-=ce;b.emp=(b.emp||0)+1;b.r=+(b.r*1.04).toFixed(4);line(L6("Yeni bir eleman aldın. (-","You hired a new employee. (-")+TL(ce)+")","good");render()})},
    {ic:"🏷️",t:L6("İşletmeyi sat","Sell the business"),d:TL(v),f:bye(L6("Sat","Sell"),L6("Satış bedeli: ","Sale price: ")+TL(v),()=>{S.p+=v;S.biz=null;PG=[];$("pg").classList.remove("on");line(L6("İşletmeni sattın. (+","You sold your business. (+")+TL(v)+")","gold");render()})},
    {ic:"🚪",t:L6("İşletmeyi kapat","Close the business"),d:"",f:bye(L6("Kapat","Close"),L6("İşletme kapatılırsa sermaye geri gelmez.","If you close the business the capital is lost."),()=>{S.biz=null;PG=[];$("pg").classList.remove("on");apply({m:-4});line(L6("İşletmeni kapattın.","You closed your business.")+" ("+fxTxt({m:-4})+")","bad");render()})}]}})}

function bizOpen(){
  if(S.age<18||S.uni)return modal(L6("Kendi İşin","Your Business"),L6("İş kurmak için 18 yaşında olmalı ve öğrenci olmamalısın.","You must be 18 and not a student to start a business."),OK);
  PG=[];if(S.biz)return bizPage();
  pgOpen(()=>({title:L6("KENDİ İŞİN","YOUR BUSINESS"),
   rows:BIZ.map(([n,c,r])=>({ic:"🏢",t:n,d:L6("Sermaye: ","Capital: ")+TL(c*wm()),f:rp(()=>{if(!canStartCareer())return;const cc=Math.round(c*wm());if(S.p<cc){line(L6("Yeterli sermayen yok.","You don't have enough capital."),"bad");return}S.p-=cc;S.biz={n,inv:cc,r,yrs:0,neg:0};H().biz.push(n);apply({m:6});line(n+L6(" işletmesi kurdun! (-"," business founded! (-")+TL(cc)+")","gold");PG=[];bizPage();render()})}))}));
}

function bizYear(b){
  b.yrs++;b.emp=b.emp||0;b.rep=b.rep==null?50:b.rep;b.hist=b.hist||[];b.total=b.total||0;
  let rev=Math.round(b.inv*b.r*(.55+Math.random())*(1+.25*b.emp)*(.6+b.rep/125)*(1+S.z/400)*(b.ad?1.25:1));
  let exp=Math.round(rev*.4+b.inv*.12+b.emp*(354000*wm())+(b.ad?b.inv*.03:0));
  const r=Math.random();
  if(r<.07){const c=Math.round(b.inv*.05);exp+=c;line(L7("Vergi denetiminde ceza yedin. (-","You were fined in a tax audit. (-")+TL(c)+")","bad")}
  else if(r<.12){const c=Math.round(b.inv*.06);exp+=c;line(L7("İşyerinde hasar oldu, tamirat gerekti. (-","There was damage and repairs were needed. (-")+TL(c)+")","bad")}
  else if(r<.2){const g=Math.round(rev*.15);rev+=g;line(L7("Büyük bir sipariş aldın! (+","You landed a big order! (+")+TL(g)+")","gold")}
  const gross=rev-exp,tax=gross>0?Math.round(gross*.15):0,net=gross-tax;exp+=tax;
  S.p+=net;b.last=net;b.total+=net;b.ad=0;b.hist.push({y:S.age,rev,exp,net});if(b.hist.length>30)b.hist.shift();
  b.rep=cl(b.rep+(net>=0?rnd(0,3):-rnd(2,6)));
  line(b.n+L7(" işletmesi bu yıl "," business this year: ")+(net>=0?"+":"")+TL(net)+(net>=0?L7(" kâr"," profit"):L7(" zarar"," loss"))+L7(" (gelir "," (revenue ")+TL(rev)+L7(", gider ",", expenses ")+TL(exp)+")",net>=0?"gold":"bad");
  b.neg=net<0?b.neg+1:0;
  if(b.neg>=3){S.biz=null;apply({m:-8});line(L7("İşletmen üst üste zarar edip iflas etti. (","Your business lost money repeatedly and went bankrupt. (")+fxTxt({m:-8})+")","bad")}
}

function bizFin(){pgOpen(()=>{const h=(S.biz&&S.biz.hist)||[];
  return{title:L7("FİNANSAL TABLO","FINANCIAL STATEMENT"),intro:chartCard(L7("Yıllık net kâr / zarar","Yearly net profit / loss"),h.map(x=>x.net)),
   rows:h.slice().reverse().map(x=>({ic:x.net>=0?"🟢":"🔴",t:L7("Yaş: ","Age: ")+x.y,d:L7("Gelir: ","Revenue: ")+TL(x.rev)+" · "+L7("Gider: ","Expenses: ")+TL(x.exp)+" · "+L7("Kâr/zarar: ","Profit/loss: ")+(x.net>=0?"+":"")+TL(x.net),ch:"",f:()=>{}}))}})}

function bizPage(){pgOpen(()=>{
  const b=S.biz,ci=Math.round(b.inv*.3),ce=Math.round(30000*wm()),v=Math.round(b.inv*(.6+Math.min(b.yrs,10)*.05)),nd=L7("Vazgeç","Cancel"),emp=b.emp||0,rep=b.rep==null?50:b.rep,hist=b.hist||[];
  const bye=(t,txt,fn)=>()=>modal(t,txt,[{t:t,f:rp(fn)},{t:nd}]);
  const rows=[
   {ic:"💵",t:L7("Yatırım yap","Invest more"),d:TL(ci)+L7(" · Sermayeyi büyütür"," · Grows capital"),f:rp(()=>{if(S.p<ci){line(L7("Yeterli paran yok.","Not enough money."),"bad");return}S.p-=ci;b.inv+=ci;line(b.n+L7(" işletmene yatırım yaptın. (-"," – you invested in your business. (-")+TL(ci)+")","good");render()})},
   {ic:"👷",t:L7("Eleman al","Hire staff"),d:TL(ce)+L7(" · Gelir ve maaş gideri artar"," · Raises revenue and payroll"),f:rp(()=>{if(emp>=10){line(L7("Daha fazla eleman alamazsın.","You can't hire more staff."),"bad");return}if(S.p<ce){line(L7("Yeterli paran yok.","Not enough money."),"bad");return}S.p-=ce;b.emp=emp+1;line(L7("Yeni bir eleman aldın. (-","You hired a new employee. (-")+TL(ce)+")","good");render()})}];
  if(emp>0)rows.push({ic:"🧾",t:"İşten çıkar",d:"Çalışan seç",f:()=>chooseDismissal(b)});
  rows.push({ic:"📣",t:L7("Reklam yap","Run an ad campaign"),d:b.ad?L7("Bu yıl aktif","Active this year"):TL(Math.round(b.inv*.03))+L7(" · Gelir %25 artar, gider yıl sonunda"," · Revenue +25%, paid at year end"),f:rp(()=>{if(b.ad){line(L7("Reklam kampanyası zaten aktif.","The ad campaign is already running."),"bad");return}b.ad=1;line(L7("Reklam kampanyası başlattın.","You started an ad campaign."),"good");render()})},
   {ic:"📊",t:L7("Finansal tablo","Financial statement"),d:L7("Gelir, gider ve kâr geçmişi","Revenue, expense and profit history"),f:bizFin},
   {ic:"🏷️",t:L7("İşletmeyi sat","Sell the business"),d:TL(v),f:bye(L7("Sat","Sell"),L7("Satış bedeli: ","Sale price: ")+TL(v),()=>{S.p+=v;S.biz=null;PG=[];$("pg").classList.remove("on");line(L7("İşletmeni sattın. (+","You sold your business. (+")+TL(v)+")","gold");render()})},
   {ic:"🚪",t:L7("İşletmeyi kapat","Close the business"),d:"",f:bye(L7("Kapat","Close"),L7("İşletme kapatılırsa sermaye geri gelmez.","If you close the business the capital is lost."),()=>{S.biz=null;PG=[];$("pg").classList.remove("on");apply({m:-4});line(L7("İşletmeni kapattın.","You closed your business.")+" ("+fxTxt({m:-4})+")","bad");render()})});
  return{title:b.n,
   intro:'<div class="row cur"><span class="ic">🏢</span><span class="tx"><b>'+esc(b.n)+'</b><small>'+L7("Sermaye: ","Capital: ")+TL(b.inv)+' · '+L7("Faaliyet yılı: ","Years running: ")+b.yrs+' · '+L7("Çalışan: ","Employees: ")+emp+' · '+L7("İtibar: ","Reputation: ")+rep+'%</small>'+(hist.length?'<small>'+L7("Son yıl net: ","Last year net: ")+(b.last>=0?"+":"")+TL(b.last)+' · '+L7("Toplam: ","Total: ")+(b.total>=0?"+":"")+TL(b.total)+'</small>':"")+'</span></div>'
    +chartCard(L7("Yıllık net kâr / zarar","Yearly net profit / loss"),hist.map(x=>x.net)),rows}})}
