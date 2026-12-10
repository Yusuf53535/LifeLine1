function jobEmoji(name){
 const icons={"Kasiyer":"🛒","Garson":"🍽️","Güvenlik görevlisi":"🛡️","Aşçı":"👨‍🍳","Kurye":"🛵","Şoför":"🚕","Satış danışmanı":"🛍️","Elektrikçi":"⚡","Hemşire":"🩺","Gazeteci":"📰","Öğretmen":"👩‍🏫","Muhasebeci":"🧮","Psikolog":"🧠","Bankacı":"🏦","Mimar":"🏛️","Mühendis":"⚙️","Avukat":"⚖️","Veri analisti":"📊","Eczacı":"💊","Yazılımcı":"💻","Diş hekimi":"🦷","Doktor":"👨‍⚕️","Veteriner":"🐾","Uçak mühendisi":"🛩️","Kimyager":"🧪","Akademisyen":"🎓","Biyolog":"🧬","Ziraat mühendisi":"🌾","Fizyoterapist":"🦵","Diyetisyen":"🥗","Antrenör":"🏋️","Otel müdürü":"🏨","Grafik tasarımcı":"🎨","Orkestra sanatçısı":"🎻","Film yönetmeni":"🎬","Moda tasarımcısı":"👗","Diplomat":"🌍","Ekonomist":"📈","Müze uzmanı":"🗿","Editör":"✍️","Sosyolog":"👥","Polis":"👮","Subay":"🎖️","Ebe":"👶","Tesisatçı":"🔧","Marangoz":"🪚","Berber":"💈","Terzi":"🧵","Çiftçi":"🚜","Balıkçı":"🎣","Tır şoförü":"🚛","Teknik servis uzmanı":"🧰","Pilot":"✈️"};
 return icons[name]||"💼";
}

function jobs(){
  pgOpen(()=>({title:"İŞLER",intro:`<div class="row cur"><span class="ic">💼</span><span class="tx"><b>İş ilanları</b><small>${S.age<18?"Tam zamanlı çalışmak için 18 yaşında olmalısın.":S.uni?"Öğrenciyken tam zamanlı çalışamazsın.":S.grad?"Mezun olduğun bölümlere uygun ilanlar açık.":"Diplomalı ilanlar için üniversiteden mezun olmalısın."}</small></span></div>`,
    rows:S.age<18||S.uni?[]:countryJobListings().map(j=>({ic:jobEmoji(j.n),t:j.n,d:"Brüt aylık "+TL(j.s*wm()/12)+" · Net aylık "+TL(salaryBreakdown(j.s*wm(),S.home||"Türkiye").net/12)+(j.z?" · Zeka "+j.z+"+":""),f:()=>{
      if(S.dead||S.age<18||S.uni||!canStartCareer())return;
      const ch=Math.min(.95,Math.max(.1,(.5+(S.z-j.z)/100)*(.75+countryLife().jobs*.3)+(S.upbringing?(S.upbringing.confidence-50)/500:0)));
      const accepted=Math.random()<ch;
      if(accepted){S.job={...j,s:Math.round(j.s*wm())};delete S.unemployment;S.perf=50;line(j.n+" olarak işe alındın!","gold")}else line(j.n+" başvurun reddedildi.","bad");
      render();drawOcc();pgDraw();
      modal("Başvuru sonucu",accepted?j.n+" olarak işe alındın! Aylık net maaş: "+TL(salaryBreakdown(S.job.s).net/12):j.n+" başvurun reddedildi. Başka bir işe başvurabilirsin.",[{t:"Kapat",p:1}]);
    }}))}));
}

function jobMenu(){
  if(S.dead)return;
  const a=S.age,b=[];
  let txt;
  if(a<18)txt="Çalışmak için 18 yaşında olmalısın.";
  else if(S.uni)txt="Üniversite öğrencisisin, mezun olunca çalışabilirsin.";
  else if(a>=65)txt="Emeklisin.";
  else txt=S.job?S.job.n+" · yıllık "+TL(S.job.s):"Şu an işsizsin.";
  if(a>=18&&!S.uni&&a<65){
    b.push({t:S.job?"Başka iş ara":"İş başvurusu",sub:"Zekana göre sonuçlanır",f:jobs});
    if(S.job){
      b.push({t:"Fazla mesai yap",sub:"+"+TL(overtimeNet(S.job.s))+", -4 mutluluk, -2 sağlık",f:()=>{if(!canOvertime())return;S.p+=Math.round(overtimeNet(S.job.s));apply({m:-4,h:-2});line("Fazla mesai yaptın. (+"+TL(overtimeNet(S.job.s))+", -4 mutluluk, -2 sağlık)","bad");render();check()}});
      b.push({t:"Zam iste",sub:"Zekana bağlı",f:()=>{if(!canAskRaise())return;if(Math.random()<.2+S.z/250){S.job={...S.job,s:Math.round(S.job.s*1.03)};line("Zam aldın! Yeni maaş: "+TL(S.job.s),"gold")}else{apply({m:-3});line("Zam isteğin reddedildi. (-3 mutluluk)","bad")}render()}});
      b.push({t:"İstifa et",sub:S.job.n,f:()=>{line(S.job.n+" işinden ayrıldın.");S.job=null;render()}});
    }
  }
  b.push({t:"Kapat",p:1});
  modal("İş",txt,b);
}

function jobWork(){
  const j=S.job;if(!j)return;
  modal(j.n,"Performans: "+S.perf+"% · Maaş "+TL(j.s)+"/yıl",[
   {t:"Çok çalış",sub:"Performans ve stres artar · -3 mutluluk, -2 sağlık",f:()=>{
     if(S.worked){line("Bu yıl zaten çok çalıştın.","bad");return}
     S.worked=true;const g=(S.lifePlan?.stress||0)>=70?rnd(1,4):rnd(6,12);S.perf=cl(S.perf+g);apply({m:-3,h:-2});
     line("Çok çalıştın, performansın arttı. (+"+g+"% performans, -3 mutluluk, -2 sağlık)","good");render();check()}},
   {t:"Fazla mesai yap",sub:"+"+TL(overtimeNet(j.s))+" · -4 mutluluk, -2 sağlık",f:()=>{if(!canOvertime())return;S.p+=overtimeNet(j.s);apply({m:-4,h:-2});line("Fazla mesai yaptın. (+"+TL(overtimeNet(j.s))+", -4 mutluluk, -2 sağlık)","bad");render();check()}},
   {t:"Zam iste",sub:"Performansına bağlı",f:()=>{
     if(!canAskRaise())return;if(Math.random()<S.perf/130){const pc=rnd(2,4);S.job.s=Math.round(S.job.s*(1+pc/100));line("Zam isteğin kabul edildi: %"+pc+". Yeni maaş "+TL(S.job.s),"gold")}
     else{apply({m:-3});line("Zam isteğin reddedildi. (-3 mutluluk)","bad")}render()}},
   {t:"İstifa et",sub:j.n,f:()=>{line(j.n+" işinden ayrıldın.");S.job=null;render()}},
   ...OK]);
}

function gigs(){
  if(S.age<16)return modal("Serbest İşler","16 yaşından sonra yapabilirsin.",OK);
  modal("Serbest İşler","Bu yıl "+S.gigN+"/3 iş yaptın.",GIG.map(x=>({t:x.n,sub:"~"+TL(x.g[0]*wm())+" - "+TL(x.g[1]*wm())+(x.z?" · Zeka "+x.z+"+":""),f:()=>{
    if(S.gigN>=3){line("Bu yıl yeterince serbest iş yaptın.","bad");return}
    if(x.z&&S.z<x.z){line("Bu işi yapacak kadar zeki değilsin.","bad");return}
    S.gigN++;const g=Math.round(rnd(x.g[0],x.g[1])*wm());S.p+=g;apply(x.fx);line(x.n+" yaptın. (+"+TL(g)+")","gold");render()}})).concat(OK));
}

function recr(){
  if(S.age<18||S.uni)return modal("İş Danışmanı","Tam zamanlı iş için 18 yaşında olmalı ve öğrenci olmamalısın.",OK);
  modal("İş Danışmanı","Danışman senin için iş bulur. Ücreti 5.000 ₺.",[{t:"Danışmanla görüş",sub:"Şansın %70",f:()=>{
    if(!canStartCareer())return;
    if(S.p<5000){line("Yeterli paran yok.","bad");return}
    S.p-=5000;
    const el=JOBS.filter(j=>ju(j)&&S.z>=j.z-10).sort((a,b)=>b.s-a.s);
    if(Math.random()<.7&&el.length){const j0=R(el.slice(0,3)),j={...j0,s:Math.round(j0.s*wm())};S.job=j;S.perf=50;line("Danışman sana "+j.n+" işini buldu!","gold")}else line("Danışman bu sefer iş bulamadı. (-5.000 ₺)","bad");
    render()}},...OK]);
}

function jobsGate(){jobs()}
