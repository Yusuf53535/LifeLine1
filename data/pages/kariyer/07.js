function part(){
  const icons=["🛒","☕","🛵"];
  pgOpen(()=>({title:"YARI ZAMANLI İŞLER",intro:'<div class="row cur"><span class="ic">🕐</span><span class="tx"><b>Yarı zamanlı işler</b><small>'+esc(S.age<16?"16 yaşından sonra çalışabilirsin.":"Okulla birlikte yapabileceğin işler.")+'</small></span></div>',rows:S.age<16?[]:PART.map((x,i)=>({ic:icons[i]||"🕐",t:x.n,d:"Brüt aylık "+TL(Math.round(x.s*wm()/12))+" · Net aylık "+TL(Math.round(salaryBreakdown(x.s*wm(),S.home||"Türkiye").net/12)),f:()=>{
    if(S.dead||S.age<16||!canStartCareer())return;
    const accepted=Math.random()<.8;
    if(accepted){S.job={...x,part:1,s:Math.round(x.s*wm())};S.perf=50;line(x.n+" olarak işe girdin.","gold")}else line(x.n+" başvurun reddedildi.","bad");
    render();drawOcc();pgDraw();modal("Başvuru sonucu",accepted?x.n+" olarak işe alındın! Aylık net maaş: "+TL(Math.round(salaryBreakdown(S.job.s).net/12)):x.n+" başvurun reddedildi.",[{t:"Kapat",p:1}]);
  }}))}));
}
