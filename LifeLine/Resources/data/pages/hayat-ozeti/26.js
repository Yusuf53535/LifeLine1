function openSummary(){
  PG=[];pgOpen(()=>{
    const h=H(),kids=(S.people||[]).filter(x=>x.role==="Oğul"||x.role==="Kız").length,wl=wlth();
    const sc=Math.max(0,Math.min(100,Math.round(Math.min(35,S.age/2.5)+(S.m+S.h+S.z+S.g)/16+Math.min(20,wl/(3000000*wm()))+kids*2+h.promo*2+(S.grad?5:0)-h.crimes*4)));
    const vd=sc>=75?LX("Efsanevi bir hayat","A legendary life"):sc>=50?LX("Güzel bir hayat","A good life"):sc>=30?LX("Sıradan bir hayat","An ordinary life"):LX("Zor bir hayat","A hard life");
    const r=(ic,t,d)=>({ic,t,d,ch:"",f:()=>{}});
    const rows=[r("⭐",LX("Hayat puanı: ","Life score: ")+sc+"/100",vd),
      r("⚰️",S.dead?LX("Ölüm nedeni","Cause of death"):LX("Durum","Status"),S.dead?S.cause:LX("Hâlâ yaşıyorsun","You are still alive")),
      r("💰",LX("Para","Money"),TL(S.p)+" · "+LX("En yüksek: ","Peak: ")+TL(h.peak)+" · "+LX("Varlıklar: ","Assets: ")+TL(wl-S.p)),
      r("💼",LX("Kariyer","Career"),(h.jobs.join(", ")||nn())+" · "+LX("Terfi: ","Promotions: ")+h.promo),
      r("🏢",LX("Girişimler","Ventures"),h.biz.join(", ")||nn()),
      r("🎓",LX("Eğitim","Education"),S.deptN||nn()),
      r("💞",LX("İlişkiler","Relationships"),(S.partner?S.partner.n+" ("+(S.married?LX("Eş","Spouse"):LX("Sevgili","Partner"))+")":nn())+" · "+LX("Çocuk: ","Children: ")+kids),
      r("🩺",LX("Hastalıklar","Illnesses"),h.dis.join(", ")||nn()),
      r("⚖️",LX("Suç kaydı","Criminal record"),LX("Yakalanma: ","Arrests: ")+h.crimes+" · "+LX("Hapis: ","Prison: ")+h.jailY+LX(" yıl"," years")),
      r("🌍",LX("Tanık olunan dünya olayları","World events witnessed"),h.wev.join(", ")||nn())];
    if(S.dead)rows.push({ic:"↩️",t:LX("Geri dön","Go back"),d:LX("Yeni hayata başla veya devam et","Start a new life or continue"),f:()=>{PG=[];$("pg").classList.remove("on");dm()}});
    return{title:LX("HAYAT ÖZETİ","LIFE SUMMARY"),rows}});
}
