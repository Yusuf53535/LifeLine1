function lifePlan(){
 return S.lifePlan||(S.lifePlan={focus:"free",pace:1,stress:0,skills:[0,0,0,0],jobs:[0,0,0,0],history:[]});
}

function planRow(ic,t,d,f){return {ic,t,d,f:f||(()=>{}),ch:f?"›":""}}

function planRefresh(){render();pgDraw();saveCurrentLife()}

function planPick(key,value){lifePlan()[key]=value;planRefresh()}

function planMoney(n){return TL(Math.round(n*Math.max(.05,wm())))}

function planBudget(){
 pgOpen(()=>{
 const p=lifePlan(),cost=yearlyCost(),pay=S.job?salaryBreakdown(S.job.s):null;
 const income=pay?pay.net:pensionExpectedAnnual()+unemploymentExpectedAnnual();
 const rent=syncPropertyUnits().filter(u=>u.rented).reduce((a,u)=>a+tenantRent(u),0);
 const delta=income+rent-cost.t;
 return {title:"Yıllık bütçe",rows:[
 planRow("📊","Tahmini aylık fark · "+TL(Math.round(delta/12)),"Yıllık "+TL(delta)+" · Bugünkü fiyatlarla. İşletme, yatırımlar, ek işler, kredi taksitleri ve beklenmedik olaylar hariç."),
 ...(S.age>=18?[reviewRow()]:[]),
 planRow("💼","Yıllık net düzenli gelir · "+TL(income),pay?"Brüt "+TL(pay.gross)+" · Vergi ve sigorta "+TL(pay.tax+pay.social):"Maaş veya emeklilik"),
 planRow("🏠","Beklenen kira · "+TL(rent),"Tüm kiralar zamanında ödenirse"),
 planRow("🧾","Yıllık gider · "+TL(cost.t),cost.t?"Gelir kesilirse nakdin yaklaşık "+Math.floor(12*Math.max(0,S.p)/cost.t)+" ay yeter.":"Düzenli gider yok."),
 ...cost.p.map(([n,v])=>planRow("·",n,TL(v)+" / yıl")),
 ...p.history.map(h=>planRow("📅",h.age+" yaş · "+TL(h.cash),"Geçen doğum gününden beri nakit değişimi "+TL(h.delta)+" · Alım ve satışlar dahil"))
 ]};
 });
}

function planWork(){
 pgOpen(()=>{
 const p=lifePlan(),c=ensureCareerProgress(),need=c&&careerPromotionRequirements();
 const rows=[planRow("📈","Performans %"+Math.round(S.perf||0)+" · Stres %"+p.stress,
 c&&c.level<careerLadder(S.job).length-1?"Sonraki unvan · "+careerLadder(S.job)[c.level+1]+" · "+c.rankYears+"/"+need.years+" yıl · Gerekli performans %"+need.performance:"Mevcut görev · "+esc(S.job.n))];
 [["Sınır koy","Stres azalır, terfi yavaşlar"],["Normal tempo","Dengeli çalış"],["Sorumluluk al","Stres %70’e ulaşınca performans kazancı azalır. Ailene daha az zaman kalır."]].forEach(([t,d],i)=>rows.push(planRow(p.pace===i?"✅":"🕒",t,d,()=>planPick("pace",i))));
 const offer=S.job.outsideOffer;
 if(offer&&offer.age===S.age)rows.push(planRow("📨","Rakip şirketten teklif",TL(offer.pay)+" brüt / yıl · Bu yıl geçerli",()=>modal("İş teklifi","Aynı meslekte kalacaksın. Şirket değiştirirsen mevcut unvandaki terfi süren yeniden başlar.",[
 {t:"Teklifi kabul et",f:()=>resolveOutsideOffer(true)},
 {t:"Patronundan karşı teklif iste",sub:"Reddedilirse iki teklif de kapanır.",f:()=>resolveOutsideOffer(false)},
 {t:"Reddet",f:()=>{delete S.job.outsideOffer;planRefresh()}},{t:"Sonra karar ver"}
 ])));
 else rows.push(planRow("🤝","Rakip şirketler","Performansın en az %70 ve aynı işte iki yılın varsa teklif gelebilir."));
 return {title:"Çalışma hayatı",rows};
 });
}

function planSkills(){
 pgOpen(()=>({title:"Beceriler ve ek işler",rows:lifeTracks.map(([ic,n],i)=>planRow(ic,n+" · %"+lifePlan().skills[i],lifePlan().jobs[i]+" teslim · "+(lifePlan().focus==="s"+i?"Bu yıl çalışıyorsun":"Pratik ve ücretli işler"),()=>planSkill(i)))}));
}

function planSkill(i){
 pgOpen(()=>{
 const p=lifePlan(),[ic,n,...titles]=lifeTracks[i],rows=[
 planRow(ic,n+" · %"+p.skills[i],"Başarılı teslim "+p.jobs[i]+" · Yılda bir alana zaman ayırabilirsin."),
 planRow(p.focus==="s"+i?"✅":"📚","Düzenli pratik yap","Her yıl becerin artar. İleri seviyelerde gelişim yavaşlar.",()=>planPick("focus","s"+i))];
 titles.forEach((title,k)=>{
 const level=[20,45,75][k],count=[0,1,3][k],fee=[12000,38000,92000][k];
 const ok=S.age>=16&&p.skills[i]>=level&&p.jobs[i]>=count;
 const selected=p.focus==="g"+i+k;
 rows.push({...planRow(selected?"✅":"💼",title,"16+ · Beceri %"+level+" · "+count+" teslim · Başarı halinde yaklaşık "+planMoney(fee)+" net. Yıllık boş zamanını kullanır.",()=>planPick("focus","g"+i+k)),disabled:!ok});
 });
 return {title:n,rows};
 });
}

function planMenu(){
 pgOpen(()=>{
 const p=lifePlan(),rows=[],i=Number(p.focus[1]);
 const label=({free:"Serbest",rest:"Dinlenme",family:"Yakınlar",study:"Ders",sport:"Spor"})[p.focus]||
 (p.focus[0]==="s"?lifeTracks[i][1]:lifeTracks[i][2+Number(p.focus[2])]);
 rows.push(planRow("📅","Bu yıl · "+label+" · Stres %"+p.stress,"Son seçimin geçerli. Ek işler bir yıl sürer, diğer tercihler değiştirene kadar sürer. %75 stresin üstünde tükenmişlik riski var."));
 const promise=pendingOuting();
 if(promise)rows.push(planRow("🤞","Gezi sözün · "+promise.n,promise.outingDue+" yaşının sonuna kadar",openDayTrips));
 if(S.age>=9)rows.push(planRow("🌿","Ruh hali",innerLabels(innerLife()).join(" · ")||"Yorgunluk, kaygı ve özgüven",openInnerLife));
 if(S.turningBook?.records?.length)rows.push(planRow("🦋","Dönüm noktaları","Geçmiş kararların ve bugüne etkileri",openTurningBook));
 rows.push(planRow("🎯","Beceriler ve ek işler","Müzik, fotoğrafçılık, yazılım ve yazarlık",planSkills));
 if(hasRegularEmployment())rows.push(planRow("💼","Çalışma hayatı","Tempo, terfi ve iş teklifleri",planWork));
 if(S.age>=18)rows.push(planRow("📊","Yıllık bütçe","Gelir, gider ve son yılların nakit değişimi",planBudget));
 for(const [key,ic,t,d] of [["family","❤️","Yakınlarına zaman ayır","Partnerin ve yakın ailenle bağını güçlendir"],["rest","🌿","Dinlen","Yoğun iş temposunda stres artışını yavaşlatır. Diğer tempolarda stresi düşürür."],["sport","🏃","Düzenli spor","Sağlık ve görünümünü geliştir"],["study","📚","Derslere odaklan","Zekân gelişir, stres artar"],["free","🗓️","Serbest bırak","Ek yük alma"]]){
 if(key==="study"&&S.age>=18&&!S.uni)continue;
 rows.push(planRow(p.focus===key?"✅":ic,t,d,()=>planPick("focus",key)));
 }
 return {title:"Yıllık plan",rows};
 });
}

function planYear(){
 if(S.age<9||S.dead||S.jail>0)return;
 const p=lifePlan();if(p.year===S.age)return;p.year=S.age;
 const cash=Math.round(S.p);
 if(Number.isFinite(p.cash)&&p.cashAge===S.age-1)p.history.unshift({age:S.age,cash,delta:cash-p.cash});
 p.cash=cash;p.cashAge=S.age;p.history.length=Math.min(5,p.history.length);
 let stress=-5,focus=p.focus;
 const family=d=>{
 const close=new Set((S.people||[]).filter(q=>!q.dead&&["Anne","Baba","Oğul","Kız","Kardeş"].includes(q.role)));
 if(S.partner)close.add(S.partner);
 for(const q of close)q.b=cl((q.b||0)+d);
 };
 if(hasRegularEmployment()){
 const j=S.job,c=ensureCareerProgress(),pace=p.pace;
 stress+=[-15,-3,25][pace];
 // Ordinary work tends towards stable performance. Exhaustion erodes the benefit of pushing harder.
 const perf=S.perf??50;
 const recovery=Math.round((60-perf)*.09);
 S.perf=cl(perf+recovery+[-3,1,p.stress>=70?1:6][pace]);
 if(pace===2)family(-3);
 if(S.overtimeYear===S.age-1)stress+=12;
 if(S.worked)stress+=11;
 delete j.outsideOffer;
 if(c&&c.rankYears>=1&&S.age-(p.lastOffer??-10)>=3&&S.perf>=70&&j.s>0&&Math.random()<.24){
 p.lastOffer=S.age;
 j.outsideOffer={age:S.age,pay:Math.round(j.s*(1+rnd(7,17)/100))};
 line("Rakip şirket "+TL(j.outsideOffer.pay)+" teklif etti. Bu yıl Çalışma hayatı bölümünden yanıt verebilirsin.","gold");
 }
 }
 if(focus==="family"){family(6);S.m=cl(S.m+2);stress-=4}
 if(focus==="rest"){stress-=hasRegularEmployment()&&p.pace===2?13:23;S.h=cl(S.h+2);S.m=cl(S.m+3)}
 if(focus==="sport"){S.h=cl(S.h+3);S.g=cl(S.g+2);stress-=6}
 if(focus==="study"){if(S.age<=18||S.uni){S.z=cl(S.z+4);stress+=9}else p.focus="free"}
 if(/^s[0-3]$/.test(focus)){
 const i=+focus[1],before=p.skills[i];stress+=5;
 p.skills[i]=cl(before+(before<45?rnd(12,19):rnd(6,11)));
 if(before<100)line(lifeTracks[i][1]+" becerin %"+p.skills[i]+" oldu."+([20,45,75].some(v=>before<v&&p.skills[i]>=v)?" Yeni işlerin koşullarına göz at.":""));
 }
 if(/^g[0-3][0-2]$/.test(focus)){
 const i=+focus[1],k=+focus[2],title=lifeTracks[i][2+k];p.focus="free";stress+=6+2*k;
 if(Math.random()<Math.max(.25,Math.min(.96,.58+(p.skills[i]-[20,45,75][k])/100+Math.min(.18,p.jobs[i]*.025)-p.stress/350-(innerLife().confidence<35 ? .10:0)))){
 const fee=Math.round([12000,38000,92000][k]*Math.max(.05,wm()));
 S.p+=fee;p.jobs[i]++;p.skills[i]=cl(p.skills[i]+4);line(title+" teslim edildi. Net "+TL(fee)+" kazandın.","gold");
 }else{S.m=cl(S.m-3);p.skills[i]=cl(p.skills[i]+2);line(title+" işi iptal oldu. Müşteri seni deneyimle ödedi. Banka deneyimi kabul etmedi.","bad")}
 }
 const old=p.stress;p.stress=cl(old+stress);
 if(old<75&&p.stress>=75)line("Stresin %"+p.stress+". Yıllık planından dinlenmeyi seçebilir veya iş temponu azaltabilirsin.","bad");
 innerYear(p);
}
